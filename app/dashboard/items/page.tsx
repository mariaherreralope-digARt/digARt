import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { ItemCard } from '@/components/items/item-card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { redirect } from 'next/navigation'

// Force dynamic rendering to always fetch fresh data
export const dynamic = 'force-dynamic'

export default async function ItemsPage() {
  const session = await requireAuth()

  if (session.user.role !== 'SELLER') {
    redirect('/dashboard')
  }

  const items = await prisma.item.findMany({
    where: { ownerId: session.user.id },
    orderBy: { createdAt: 'desc' },
  })


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl">My Items</h1>
        <Link href="/dashboard/items/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Item
          </Button>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] border rounded-lg bg-muted/10">
          <p className="text-muted-foreground mb-4">You haven&apos;t created any items yet.</p>
          <Link href="/dashboard/items/new">
            <Button variant="outline">Create your first item</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}
