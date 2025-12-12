'use server'

import { requireAdmin } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { UserRole, ItemStatus } from '@prisma/client'

export async function updateUserRole(userId: string, newRole: UserRole) {

  try {
    await requireAdmin()

    await prisma.user.update({
      where: { id: userId },
      data: { role: newRole },
    })

    revalidatePath('/dashboard/users')
    return { success: true }
  } catch (error) {
    console.error('Failed to update user role:', error)
    return { error: 'Failed to update user role' }
  }
}

export async function deleteUser(userId: string) {
  try {
    await requireAdmin()

    await prisma.user.delete({
      where: { id: userId },
    })

    revalidatePath('/dashboard/users')
    return { success: true }
  } catch (error) {
    console.error('Failed to delete user:', error)
    return { error: 'Failed to delete user' }
  }
}

export async function deleteProduct(itemId: string) {
  try {
    await requireAdmin()

    await prisma.item.delete({
      where: { id: itemId },
    })

    revalidatePath('/dashboard/admin/products')
    return { success: true }
  } catch (error) {
    console.error('Failed to delete product:', error)
    return { error: 'Failed to delete product' }
  }
}

export async function updateProductStatus(itemId: string, newStatus: ItemStatus) {
  try {
    await requireAdmin()

    await prisma.item.update({
      where: { id: itemId },
      data: { status: newStatus },
    })

    revalidatePath('/dashboard/admin/products')
    return { success: true }
  } catch (error) {
    console.error('Failed to update product status:', error)
    return { error: 'Failed to update product status' }
  }
}

