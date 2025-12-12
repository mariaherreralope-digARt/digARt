import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { ProfileForm } from './profile-form'

export default async function ProfilePage() {
  const session = await requireAuth()
  
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      bio: true,
    }
  })

  if (!user) {
    return null
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      <div className="flex items-center mb-6">
        <h1 className="text-lg font-semibold md:text-2xl">Profile</h1>
      </div>
      
      <ProfileForm user={user} />
    </div>
  )
}
