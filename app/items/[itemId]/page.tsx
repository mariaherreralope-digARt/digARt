import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ArrowLeft, ShoppingCart } from 'lucide-react'
import { auth } from '@/lib/auth'
import { BuyButton } from '@/components/transactions/buy-button'

interface ItemPageProps {
  params: {
    itemId: string
  }
}

// Force dynamic rendering to always fetch fresh item data
export const dynamic = 'force-dynamic'

export default async function ItemPage({ params }: ItemPageProps) {
  const session = await auth()
  
  const item = await prisma.item.findUnique({
    where: { id: params.itemId },
    include: {
      owner: {
        select: {
          name: true,
          email: true,
        }
      }
    }
  })

  if (!item) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="border-b bg-background">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Marketplace
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Placeholder */}
          <div className="aspect-square rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
            No Image Available
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">{item.category}</Badge>
                <span className="text-sm text-muted-foreground">
                  Listed by {item.owner.name || item.owner.email}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">{item.title}</h1>
            </div>

            <div className="text-3xl font-bold text-primary">
              ${item.price.toFixed(2)}
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <p>{item.description || 'No description provided.'}</p>
            </div>

            <div className="pt-6 border-t">
              {item.status === 'SOLD' ? (
                 <Button className="w-full" size="lg" disabled>
                   Sold Out
                 </Button>
              ) : session?.user?.id === item.ownerId ? (
                <Link href={`/dashboard/items/${item.id}/edit`}>
                  <Button className="w-full" size="lg" variant="outline">
                    Edit Item
                  </Button>
                </Link>
              ) : (
                <BuyButton itemId={item.id} price={item.price} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
