const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function createTestTransaction() {
  try {
    // Find the admin and user
    const admin = await prisma.user.findUnique({
      where: { email: 'admin@example.com' }
    })

    const user = await prisma.user.findUnique({
      where: { email: 'user@example.com' }
    })

    // Find an item owned by user
    const item = await prisma.item.findFirst({
      where: { ownerId: user.id }
    })

    if (!admin || !user || !item) {
      console.error('Missing data: admin, user, or item not found')
      return
    }

    console.log('Creating test transaction...')
    console.log(`Buyer: ${admin.email}`)
    console.log(`Seller: ${user.email}`)
    console.log(`Item: ${item.title} ($${item.price})`)

    // Create a transaction (simulating what the webhook would do)
    const transaction = await prisma.transaction.create({
      data: {
        amount: item.price,
        platformFee: item.price * 0.05, // 5% platform fee
        sellerAmount: item.price * 0.95, // 95% to seller
        status: 'COMPLETED',
        buyerId: admin.id,
        sellerId: user.id,
        itemId: item.id,
        stripePaymentId: 'test_payment_' + Date.now(), // Mock Stripe payment ID
      },
    })

    console.log('\n✅ Transaction created successfully!')
    console.log(`Transaction ID: ${transaction.id}`)
    console.log(`Amount: $${transaction.amount}`)
    console.log(`Platform Fee: $${transaction.platformFee}`)
    console.log(`Seller Amount: $${transaction.sellerAmount}`)

    // Update item status to SOLD
    await prisma.item.update({
      where: { id: item.id },
      data: { status: 'SOLD' }
    })

    console.log(`\n✅ Item "${item.title}" marked as SOLD`)

    console.log('\n📊 Now check http://localhost:3000/dashboard/purchases as admin')
    console.log('   or http://localhost:3000/dashboard/sales as user')

  } catch (error) {
    console.error('Error creating test transaction:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createTestTransaction()
