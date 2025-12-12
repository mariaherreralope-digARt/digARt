import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { ItemForm } from '@/components/items/item-form'
import { notFound, redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

interface EditItemPageProps {
  params: {
    itemId: string
  }
}

export default async function EditItemPage({ params }: EditItemPageProps) {
  const session = await requireAuth()

  if (session.user.role !== 'SELLER') {
    redirect('/dashboard')
  }

  const item = await prisma.item.findUnique({
    where: { id: params.itemId },
  })

  // Ensure current user owns the item
  if (!item || item.ownerId !== session.user.id) {
    redirect('/dashboard/items')
  }

  if (!item) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Edit Item</h1>
      </div>
      <ItemForm item={item} mode="edit" />
    </div>
  )
}
