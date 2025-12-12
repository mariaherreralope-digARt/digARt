'use server'

import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { getDownloadUrl } from '@/lib/storage'

export async function getDownloadUrlAction(itemId: string): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const session = await requireAuth()

    // verify ownership: user must have a COMPLETED transaction for this item
    const transaction = await prisma.transaction.findFirst({
      where: {
        buyerId: session.user.id,
        itemId: itemId,
        status: 'COMPLETED'
      },
      include: {
        item: true
      }
    })

    if (!transaction) {
      return { success: false, error: 'You have not purchased this item or the purchase is incomplete.' }
    }

    if (!transaction.item.fileUrl) {
      return { success: false, error: 'This item does not have a digital file associated with it.' }
    }

    const downloadUrl = await getDownloadUrl(transaction.item.fileUrl)

    return { success: true, url: downloadUrl }

  } catch (error) {
    console.error('Download action error:', error)
    return { success: false, error: 'Failed to generate download link' }
  }
}
