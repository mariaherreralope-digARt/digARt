'use client'

import { Item, ItemStatus } from '@prisma/client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Trash, CheckCircle, XCircle } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { deleteProduct, updateProductStatus } from '@/app/actions/admin'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'

interface ProductsTableProps {
  items: (Item & { owner: { email: string } })[]
}

export function ProductsTable({ items }: ProductsTableProps) {
  async function handleStatusUpdate(itemId: string, newStatus: ItemStatus) {
    const result = await updateProductStatus(itemId, newStatus)
    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success('Product status updated')
    }
  }

  async function handleDelete(itemId: string) {
    if (!confirm('Are you sure you want to delete this product?')) return
    
    const result = await deleteProduct(itemId)
    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success('Product deleted')
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Seller</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.title}</TableCell>
              <TableCell>{item.owner.email}</TableCell>
              <TableCell>${item.price.toFixed(2)}</TableCell>
              <TableCell>
                <Badge variant={item.status === 'PUBLISHED' ? 'default' : 'secondary'}>
                    {item.status}
                </Badge>
              </TableCell>
              <TableCell>{new Date(item.createdAt).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigator.clipboard.writeText(item.id)}>
                      Copy ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => handleStatusUpdate(item.id, 'PUBLISHED')}>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Publish
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusUpdate(item.id, 'DRAFT')}>
                      <XCircle className="mr-2 h-4 w-4" />
                      Unpublish
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(item.id)}>
                      <Trash className="mr-2 h-4 w-4" />
                      Delete Product
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
