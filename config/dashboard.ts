import {
  LayoutDashboard,
  Package,
  Settings,
  User,
  ShoppingCart,
  DollarSign,
  Users,
  FileText,
  MessageSquare
} from 'lucide-react'

export const dashboardConfig = {
  adminNav: [
    {
      title: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'User Management',
      href: '/dashboard/users',
      icon: Users,
    },
    {
      title: 'Products',
      href: '/dashboard/admin/products',
      icon: Package,
    },
    {
      title: 'Reports',
      href: '/dashboard/admin/reports',
      icon: FileText,
    },
    {
      title: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
    },
  ],
  sellerNav: [
    {
      title: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'My Products',
      href: '/dashboard/items',
      icon: Package,
    },
    {
      title: 'Orders',
      href: '/dashboard/orders',
      icon: ShoppingCart,
    },
    {
      title: 'Analytics',
      href: '/dashboard/analytics',
      icon: DollarSign,
    },
    {
      title: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
    },
  ],
  buyerNav: [
    {
      title: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'My Purchases',
      href: '/dashboard/purchases',
      icon: ShoppingCart,
    },
    {
      title: 'Wishlist',
      href: '/dashboard/wishlist',
      icon: Package,
    },
    {
      title: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
    },
  ],
  // Keep sidebarNav for backward compatibility if needed, or default to buyer
  sidebarNav: [
    {
      title: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
    },
  ]
}

