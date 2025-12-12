import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Link as LinkIcon, ShoppingCart, Heart } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function BuyerDashboard() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>My Purchases</CardTitle>
            <CardDescription>View your purchase history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
                <ShoppingCart className="h-8 w-8 text-muted-foreground" />
                <Link href="/dashboard/purchases">
                    <Button variant="outline">View All</Button>
                </Link>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Wishlist</CardTitle>
             <CardDescription>Your saved items</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex items-center justify-between">
                <Heart className="h-8 w-8 text-muted-foreground" />
                <Link href="/dashboard/wishlist">
                    <Button variant="outline">View Wishlist</Button>
                </Link>
            </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>Recommended</CardTitle>
             <CardDescription>Items you might like</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Recommendations coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
