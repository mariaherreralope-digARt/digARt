'use server'

import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { createLog } from '@/lib/logger'

export async function purchaseItemAction(itemId: string) {
  try {
    const session = await requireAuth()

    // Use interactive transaction to ensure atomicity
    const result = await prisma.$transaction(async (tx) => {
      // 1. Verify item availability within the transaction
      // We lock the row or just check it again to be sure
      const item = await tx.item.findUnique({
        where: { id: itemId },
        include: { owner: true }
      })

      if (!item) {
        throw new Error('Item not found')
      }

      if (item.status !== 'PUBLISHED') {
        throw new Error('Item is not available for purchase')
      }

      if (item.ownerId === session.user.id) {
        throw new Error('You cannot buy your own item')
      }

      // 2. Update Item Status FIRST to prevent other transactions from picking it up
      // This acts as a lock if we were using select for update, but here the update itself will fail if someone else updated it first?
      // Actually, standard update won't fail if it was already updated, it just updates it again.
      // But since we checked status above, we are relatively safe in RepeatableRead isolation (default in Prisma/Postgres usually).
      // To be strictly safe against race conditions where two people read 'PUBLISHED' at the same time:
      const updatedItem = await tx.item.update({
        where: {
          id: itemId,
          status: 'PUBLISHED' // Optimistic concurrency control: only update if it's still PUBLISHED
        },
        data: { status: 'SOLD' },
      })

      // If update fails (e.g. record not found because status changed), it throws error in Prisma if we use update? 
      // No, update throws if 'where' doesn't match? Yes, RecordNotFound.

      // 3. Create Transaction
      const transaction = await tx.transaction.create({
        data: {
          amount: item.price,
          platformFee: item.price * 0.05,
          sellerAmount: item.price * 0.95,
          status: 'COMPLETED',
          buyerId: session.user.id,
          sellerId: item.ownerId,
          itemId: item.id,
        },
      })

      // 4. Log the transaction (inside transaction or outside? Inside is safer for consistency)
      // Note: createLog uses prisma.log.create, we should pass tx to it if we want it in same transaction, 
      // but our createLog helper doesn't support tx yet. 
      // For now, we'll log after the transaction commits, or we'd need to refactor createLog.
      // Let's log after to keep it simple, logging is less critical than money.

      return { item, transaction }
    })

    // Log outside the transaction
    await createLog('ITEM_PURCHASED', session.user.id, `Item: ${result.item.title}, Price: ${result.item.price}`)
    await createLog('TRANSACTION_COMPLETED', session.user.id, `Transaction ID: ${result.transaction.id}`)

    revalidatePath('/')
    revalidatePath(`/items/${itemId}`)
    revalidatePath('/dashboard/purchases')
    revalidatePath('/dashboard/orders')

    return { success: true }
  } catch (error: any) {
    console.error('Purchase error:', error)
    // Handle Prisma "Record to update not found" error which means race condition hit
    if (error.code === 'P2025' || error.message.includes('Record to update not found')) {
      return { error: 'Item was just sold to someone else' }
    }
    return { error: error.message || 'Failed to complete purchase' }
  }
}
