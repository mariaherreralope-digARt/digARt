import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { format } from 'date-fns'

export const metadata = {
  title: 'Orders',
  description: 'View your received orders.',
}

export default async function SalesPage() {
  const session = await requireAuth()

  const sales = await prisma.transaction.findMany({
    where: { sellerId: session.user.id },
    include: {
      item: true,
      buyer: {
        select: { name: true, email: true }
      }
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Orders</h1>
      </div>

      {sales.length === 0 ? (
        <div className="text-center py-10 border rounded-lg bg-muted/10">
          <p className="text-muted-foreground">You haven&apos;t received any orders yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {sales.map((sale) => (
            <Card key={sale.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {sale.item.title}
                </CardTitle>
                <Badge variant="outline">
                  {format(sale.createdAt, 'MMM d, yyyy')}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      +${sale.sellerAmount.toFixed(2)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Buyer: {sale.buyer.name || sale.buyer.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Original Price: ${sale.amount.toFixed(2)} (Fee: ${sale.platformFee.toFixed(2)})
                    </p>
                  </div>
                  <Link href={`/items/${sale.item.id}`} className="text-sm text-primary hover:underline">
                    View Item
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
