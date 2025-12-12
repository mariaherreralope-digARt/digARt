import { requireAuth } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, Package } from 'lucide-react'
import Image from 'next/image'
import { getDownloadUrlAction } from '@/app/actions/download'
import { formatCurrency } from '@/lib/utils'
import { redirect } from 'next/navigation'

export default async function PurchasesPage() {
  const session = await requireAuth()

  const purchases = await prisma.transaction.findMany({
    where: {
      buyerId: session.user.id,
      status: 'COMPLETED',
    },
    include: {
      item: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Purchases</h1>
        <p className="text-muted-foreground">Manage and download your purchased items.</p>
      </div>

      {purchases.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
            <Package className="h-12 w-12 text-muted-foreground" />
            <p className="text-lg font-medium">No purchases yet</p>
            <p className="text-muted-foreground text-center max-w-sm">
              You haven&apos;t purchased any items yet. Browse the marketplace to find something cool!
            </p>
            <Button asChild>
                <a href="/dashboard">Browse Items</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {purchases.map((purchase) => (
            <Card key={purchase.id} className="flex flex-col overflow-hidden">
             <div className="relative aspect-video w-full bg-muted">
                {purchase.item.images.length > 0 ? (
                    <Image
                    src={purchase.item.images[0]}
                    alt={purchase.item.title}
                    fill
                    className="object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                    <Package className="h-12 w-12 text-muted-foreground/50" />
                    </div>
                )}
             </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle className="line-clamp-1">{purchase.item.title}</CardTitle>
                    <Badge variant="outline">{purchase.item.category}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                    Purchased on {new Date(purchase.createdAt).toLocaleDateString()}
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {purchase.item.description}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-center bg-muted/20 p-4">
                 <div className="text-sm font-semibold">
                    {formatCurrency(purchase.amount)}
                 </div>
                 <form action={async () => {
                   'use server'
                   const result = await getDownloadUrlAction(purchase.item.id)
                   if (result.success && result.url) {
                     redirect(result.url)
                   }
                  //  Simple error handling for demo - in prod would use toast or state
                  if (result.error) {
                      console.error(result.error)
                  }
                 }}>
                    <Button size="sm" variant="default" className="gap-2">
                        <Download className="h-4 w-4" />
                        Download
                    </Button>
                 </form>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
