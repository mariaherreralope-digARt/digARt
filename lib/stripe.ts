import Stripe from 'stripe'

// Only initialize Stripe if the secret key is available
export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2025-11-17.clover',
    typescript: true,
  })
  : null

// Validate Stripe configuration in production
if (process.env.NODE_ENV === 'production' && !process.env.STRIPE_SECRET_KEY) {
  console.warn('Warning: Stripe configuration missing in production')
}
