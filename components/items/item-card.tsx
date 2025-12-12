'use client'

import { Item } from '@prisma/client'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Edit, Trash2 } from 'lucide-react'
import { deleteItemAction } from '@/app/actions/item'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface ItemCardProps {
  item: Pick<Item, 'id' | 'title' | 'price' | 'status' | 'category' | 'createdAt'>
}

export function ItemCard({ item }: ItemCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleDelete() {
    if (!confirm('Are you sure you want to delete this item?')) return

    setIsDeleting(true)
    try {
      const result = await deleteItemAction(item.id)
      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success('Item deleted')
        router.refresh()
      }
    } catch (error) {
      toast.error('Failed to delete item')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {item.title}
        </CardTitle>
        <Badge variant={item.status === 'PUBLISHED' ? 'default' : 'secondary'}>
          {item.status}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">${item.price.toFixed(2)}</div>
        <p className="text-xs text-muted-foreground">
          {item.category}
        </p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Link href={`/dashboard/items/${item.id}/edit`}>
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </Link>
        <Button 
          variant="destructive" 
          size="sm" 
          onClick={handleDelete}
          disabled={isDeleting}
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  )
}
