'use server'

import { requireAuth } from '@/lib/session'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { headers } from 'next/headers'

export async function createCheckoutSessionAction(itemId: string) {
  try {
    if (!stripe) {
      throw new Error('Stripe not configured')
    }

    const session = await requireAuth()
    const headersList = headers()
    const origin = headersList.get('origin') || 'http://localhost:3000'

    const item = await prisma.item.findUnique({
      where: { id: itemId },
    })

    if (!item) {
      return { error: 'Item not found' }
    }

    if (item.status !== 'PUBLISHED') {
      return { error: 'Item is not available for purchase' }
    }

    if (item.ownerId === session.user.id) {
      return { error: 'You cannot buy your own item' }
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: item.title,
              description: item.description || undefined,
              // images: item.images, // Add images if available
            },
            unit_amount: Math.round(item.price * 100), // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      metadata: {
        itemId: item.id,
        buyerId: session.user.id,
        sellerId: item.ownerId,
      },
      success_url: `${origin}/dashboard/purchases?success=true`,
      cancel_url: `${origin}/items/${item.id}?canceled=true`,
    })

    return { url: checkoutSession.url }
  } catch (error: any) {
    console.error('Stripe Checkout Error:', error)
    return { error: error.message || 'Failed to create checkout session' }
  }
}
