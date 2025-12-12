const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function checkTransactions() {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        item: true,
        buyer: true,
        seller: true
      }
    })

    console.log(`Found ${transactions.length} transactions:`)
    transactions.forEach(t => {
      console.log(`- ID: ${t.id}`)
      console.log(`  Amount: $${t.amount}`)
      console.log(`  Status: ${t.status}`)
      console.log(`  Item: ${t.item.title}`)
      console.log(`  Buyer: ${t.buyer.email}`)
      console.log(`  Stripe ID: ${t.stripePaymentId}`)
      console.log('---')
    })
  } catch (error) {
    console.error('Error checking transactions:', error)
  } finally {
    await prisma.$disconnect()
  }
}

checkTransactions()
