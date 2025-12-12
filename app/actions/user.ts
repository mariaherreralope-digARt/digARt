'use server'

import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { updateProfileSchema } from '@/lib/validations'
import { revalidatePath } from 'next/cache'
import { createLog } from '@/lib/logger'

export async function updateProfileAction(formData: FormData) {
  try {
    const session = await requireAuth()

    const data = {
      name: formData.get('name') as string,
      bio: formData.get('bio') as string,
    }

    const validated = updateProfileSchema.parse(data)

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: validated.name,
        bio: validated.bio,
      },
    })

    await createLog('PROFILE_UPDATED', session.user.id)

    revalidatePath('/dashboard')
    revalidatePath('/dashboard/profile')

    return { success: true }
  } catch (error) {
    console.error('Profile update error:', error)
    return { error: 'Failed to update profile' }
  }
}
