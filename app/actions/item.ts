'use server'

import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { uploadFile } from '@/lib/storage'
import { createItemSchema, updateItemSchema } from '@/lib/validations'
import { revalidatePath } from 'next/cache'
import { createLog } from '@/lib/logger'
import { redirect } from 'next/navigation'

export async function createItemAction(formData: FormData) {
  try {
    const session = await requireAuth()

    if (session.user.role !== 'SELLER') {
      return { error: 'Unauthorized: Only sellers can create items' }
    }

    let fileData = {}
    const file = formData.get('file') as File | null
    if (file && file.size > 0) {
      console.log('File received for upload:', file.name, file.size)
      const uploadResult = await uploadFile(file)
      fileData = {
        fileUrl: uploadResult.url,
        fileName: uploadResult.name,
        fileSize: uploadResult.size
      }
    }

    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      category: formData.get('category') as string,
      ...fileData
    }

    const validated = createItemSchema.parse(data)

    const item = await prisma.item.create({
      data: {
        ...validated,
        ownerId: session.user.id,
      },
    })

    await createLog('ITEM_CREATED', session.user.id, `Item ID: ${item.id}`)

    revalidatePath('/dashboard/items')
    return { success: true, itemId: item.id }
  } catch (error) {
    console.error('Create item error:', error)
    return { error: 'Failed to create item' }
  }
}

export async function updateItemAction(itemId: string, formData: FormData) {
  try {
    const session = await requireAuth()

    if (session.user.role !== 'SELLER') {
      return { error: 'Unauthorized: Only sellers can update items' }
    }

    let fileData = {}
    const file = formData.get('file') as File | null
    if (file && file.size > 0) {
      console.log('File received for update:', file.name, file.size)
      const uploadResult = await uploadFile(file)
      fileData = {
        fileUrl: uploadResult.url,
        fileName: uploadResult.name,
        fileSize: uploadResult.size
      }
    }

    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      category: formData.get('category') as string,
      ...fileData
    }

    const validated = updateItemSchema.parse(data)

    const item = await prisma.item.findUnique({
      where: { id: itemId },
    })

    if (!item || item.ownerId !== session.user.id) {
      return { error: 'Unauthorized' }
    }

    await prisma.item.update({
      where: { id: itemId },
      data: validated,
    })

    await createLog('ITEM_UPDATED', session.user.id, `Item ID: ${itemId}`)

    revalidatePath('/dashboard/items')
    revalidatePath(`/dashboard/items/${itemId}`)

    return { success: true }
  } catch (error) {
    console.error('Update item error:', error)
    return { error: 'Failed to update item' }
  }
}

export async function deleteItemAction(itemId: string) {
  try {
    const session = await requireAuth()

    if (session.user.role !== 'SELLER') {
      return { error: 'Unauthorized: Only sellers can delete items' }
    }

    const item = await prisma.item.findUnique({
      where: { id: itemId },
    })

    if (!item || item.ownerId !== session.user.id) {
      return { error: 'Unauthorized' }
    }

    await prisma.item.delete({
      where: { id: itemId },
    })

    await createLog('ITEM_DELETED', session.user.id, `Item ID: ${itemId}`)

    revalidatePath('/dashboard/items')
    return { success: true }
  } catch (error) {
    console.error('Delete item error:', error)
    return { error: 'Failed to delete item' }
  }
}
