import { requireAdmin } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { UsersTable } from '@/components/admin/users-table'

export const dynamic = 'force-dynamic'

export default async function UsersPage() {
  // RBAC Check: This will redirect if not admin
  await requireAdmin()

  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
      </div>
      <UsersTable users={users} />
    </div>
  )
}
