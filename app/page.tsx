import { prisma } from '@/lib/prisma'
import { Hero } from '@/components/marketplace/hero'
import { MarketplaceCard } from '@/components/marketplace/marketplace-card'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'

// Force dynamic rendering to always fetch fresh data
export const dynamic = 'force-dynamic'

export default async function Home() {
  // In a real app, we would filter by status='PUBLISHED'
  const items = await prisma.item.findMany({
    orderBy: { createdAt: 'desc' },
    take: 12,
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />
        
        <section id="browse" className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Latest Items</h2>
          </div>
          
          {items.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No items found. Be the first to list something!
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <MarketplaceCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t py-8 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 SaaS MVP. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
