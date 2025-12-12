import { Item } from '@prisma/client'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Eye } from 'lucide-react'

interface MarketplaceCardProps {
  item: Pick<Item, 'id' | 'title' | 'price' | 'category' | 'createdAt'>
}

export function MarketplaceCard({ item }: MarketplaceCardProps) {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg line-clamp-1">{item.title}</CardTitle>
          <Badge variant="secondary">{item.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</div>
      </CardContent>
      <CardFooter>
        <Link href={`/items/${item.id}`} className="w-full">
          <Button className="w-full">
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
