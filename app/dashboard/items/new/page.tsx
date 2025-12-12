import { ItemForm } from '@/components/items/item-form'
import { requireAuth } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function NewItemPage() {
  const session = await requireAuth()

  if (session.user.role !== 'SELLER') {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Create Item</h1>
      </div>
      <ItemForm mode="create" />
    </div>
  )
}
