import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'
import { createLog } from '@/lib/logger'
import Stripe from 'stripe'

export async function POST(req: Request) {
  console.log('🔵 Webhook received')

  if (!stripe) {
    console.log('❌ Stripe not configured')
    return new NextResponse('Stripe not configured', { status: 503 })
  }

  const body = await req.text()
  const signature = headers().get('Stripe-Signature') as string

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
    console.log('✅ Webhook signature verified, event type:', event.type)
  } catch (error: any) {
    console.log('❌ Webhook signature verification failed:', error.message)
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 })
  }

  const session = event.data.object as Stripe.Checkout.Session

  if (event.type === 'checkout.session.completed') {
    console.log('🛒 Processing checkout.session.completed')
    console.log('Session ID:', session.id)
    console.log('Session metadata:', session.metadata)

    const itemId = session.metadata?.itemId
    const buyerId = session.metadata?.buyerId
    const sellerId = session.metadata?.sellerId

    console.log('Extracted metadata - itemId:', itemId, 'buyerId:', buyerId, 'sellerId:', sellerId)

    if (!itemId || !buyerId || !sellerId) {
      console.log('❌ Missing metadata in session')
      return new NextResponse('Webhook Error: Missing metadata', { status: 400 })
    }

    try {
      console.log('💾 Starting database transaction')

      // Use transaction for idempotency and atomicity
      await prisma.$transaction(async (tx) => {
        // Check if transaction already exists (idempotency)
        const existingTransaction = await tx.transaction.findFirst({
          where: { stripePaymentId: session.id }
        })

        if (existingTransaction) {
          console.log('⚠️ Transaction already exists, skipping')
          return // Already processed
        }

        const item = await tx.item.findUnique({ where: { id: itemId } })
        if (!item) {
          console.log('❌ Item not found:', itemId)
          throw new Error('Item not found')
        }

        console.log('✅ Item found:', item.title)

        // Create Transaction
        const amount = session.amount_total ? session.amount_total / 100 : 0
        console.log('💰 Amount:', amount)

        const transaction = await tx.transaction.create({
          data: {
            amount: amount,
            platformFee: amount * 0.05,
            sellerAmount: amount * 0.95,
            status: 'COMPLETED',
            buyerId: buyerId,
            sellerId: sellerId,
            itemId: itemId,
            stripePaymentId: session.id,
          },
        })

        console.log('✅ Transaction created:', transaction.id)
        console.log('   - Buyer ID:', buyerId)
        console.log('   - Seller ID:', sellerId)
        console.log('   - Item ID:', itemId)
        console.log('   - Amount:', amount)

        // Digital products remain available for purchase
        // Item status is not changed to SOLD automatically
        // Admins can manually set status if needed

        // We can't use createLog inside transaction easily as it's not tx-aware yet, 
        // but we can log after.
      })

      console.log('📝 Creating logs')
      await createLog('ITEM_PURCHASED', buyerId, `Item ID: ${itemId}`)
      await createLog('TRANSACTION_COMPLETED', buyerId, `Stripe Session: ${session.id}`)

      console.log('✅ Webhook processing complete')

    } catch (error) {
      console.error('❌ Webhook handler error:', error)
      return new NextResponse('Webhook Handler Error', { status: 500 })
    }
  } else {
    console.log('ℹ️ Ignoring event type:', event.type)
  }

  return new NextResponse(null, { status: 200 })
}
