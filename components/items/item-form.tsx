'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { createItemAction, updateItemAction } from '@/app/actions/item'
import { toast } from 'sonner'
import { Item } from '@prisma/client'

interface ItemFormProps {
  item?: Pick<Item, 'id' | 'title' | 'description' | 'price' | 'category'>
  mode: 'create' | 'edit'
}

export function ItemForm({ item, mode }: ItemFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    try {
      let result
      if (mode === 'create') {
        result = await createItemAction(formData)
      } else {
        if (!item?.id) return
        result = await updateItemAction(item.id, formData)
      }

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success(mode === 'create' ? 'Item created successfully' : 'Item updated successfully')
        router.push('/dashboard/items')
        router.refresh()
      }
    } catch (error) {
      toast.error('Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{mode === 'create' ? 'Create New Item' : 'Edit Item'}</CardTitle>
      </CardHeader>
      <form action={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input 
              id="title" 
              name="title" 
              defaultValue={item?.title} 
              placeholder="Item title" 
              required 
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input 
              id="category" 
              name="category" 
              defaultValue={item?.category} 
              placeholder="Category (e.g., Electronics)" 
              required 
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Price ($)</Label>
            <Input 
              id="price" 
              name="price" 
              type="number" 
              step="0.01" 
              min="0"
              defaultValue={item?.price} 
              placeholder="0.00" 
              required 
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              name="description" 
              defaultValue={item?.description || ''} 
              placeholder="Describe your item..." 
              className="min-h-[100px]"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">Digital File (Optional)</Label>
            <Input 
              id="file" 
              name="file" 
              type="file" 
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground">Upload your digital product here.</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Saving...' : (mode === 'create' ? 'Create Item' : 'Update Item')}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
