'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createCheckoutSessionAction } from '@/app/actions/stripe'
import { toast } from 'sonner'
import { ShoppingCart } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface BuyButtonProps {
  itemId: string
  price: number
}

export function BuyButton({ itemId, price }: BuyButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function handlePurchase() {
    setIsLoading(true)
    try {
      const result = await createCheckoutSessionAction(itemId)
      if (result.error) {
        toast.error(result.error)
        setIsLoading(false)
      } else if (result.url) {
        window.location.href = result.url
      }
    } catch (error) {
      toast.error('Something went wrong')
      setIsLoading(false)
    }
  }

  return (
    <Button 
      className="w-full" 
      size="lg" 
      onClick={handlePurchase}
      disabled={isLoading}
    >
      <ShoppingCart className="h-5 w-5 mr-2" />
      {isLoading ? 'Redirecting to Stripe...' : 'Buy Now'}
    </Button>
  )
}
