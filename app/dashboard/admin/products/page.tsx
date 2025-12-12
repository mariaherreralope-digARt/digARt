import { requireAdmin } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { ProductsTable } from '@/components/admin/products-table'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  await requireAdmin()

  const items = await prisma.item.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      owner: {
        select: { email: true }
      }
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Product Management</h1>
      </div>
      <ProductsTable items={items} />
    </div>
  )
}
