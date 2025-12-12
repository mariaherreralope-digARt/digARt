import { requireAuth } from '@/lib/session'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { AdminDashboard } from '@/components/dashboard/admin-dashboard'
import { SellerDashboard } from '@/components/dashboard/seller-dashboard'
import { BuyerDashboard } from '@/components/dashboard/buyer-dashboard'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const session = await requireAuth()

  if (session.user.role === 'ADMIN') {
    return <AdminDashboard />
  }

  if (session.user.role === 'SELLER') {
    return <SellerDashboard />
  }

  return <BuyerDashboard />
}
