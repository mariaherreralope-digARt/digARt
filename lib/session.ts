import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

// Check if we're in build mode
const isBuildTime = process.env.NEXT_PHASE === 'phase-production-build' || process.env.NEXT_BUILD === 'true'

export async function getSession() {
  if (isBuildTime) {
    return null
  }

  try {
    const session = await auth()
    return session
  } catch (error) {
    console.error('Session error:', error)
    return null
  }
}

export async function requireAuth() {
  if (isBuildTime) {
    return {
      user: {
        id: 'mock-id',
        email: 'mock@example.com',
        name: 'Mock User',
        role: 'USER',
      },
      expires: new Date().toISOString(),
    }
  }

  const session = await getSession()
  if (!session) {
    redirect('/auth/signin')
  }
  return session
}

export async function requireAdmin() {
  if (isBuildTime) {
    return {
      user: {
        id: 'mock-admin-id',
        email: 'admin@example.com',
        name: 'Mock Admin',
        role: 'ADMIN',
      },
      expires: new Date().toISOString(),
    }
  }

  const session = await requireAuth()
  if (session.user.role !== 'ADMIN') {
    redirect('/dashboard')
  }
  return session
}
