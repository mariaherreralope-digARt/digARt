
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding test data for purchases...')

  const password = await bcrypt.hash('password123', 10)

  // 1. Create Seller
  const sellerEmail = 'seller-test@example.com'
  const seller = await prisma.user.upsert({
    where: { email: sellerEmail },
    update: {},
    create: {
      email: sellerEmail,
      name: 'Test Seller',
      password,
      role: 'SELLER',
    },
  })
  console.log('Seller created/found:', seller.email)

  // 2. Create Buyer
  const buyerEmail = 'buyer-test@example.com'
  const buyer = await prisma.user.upsert({
    where: { email: buyerEmail },
    update: {},
    create: {
      email: buyerEmail,
      name: 'Test Buyer',
      password,
      role: 'USER',
    },
  })
  console.log('Buyer created/found:', buyer.email)

  // 3. Create Item with Digital File
  const item = await prisma.item.create({
    data: {
      title: 'Digital Art Pack (Test)',
      description: 'A beautiful collection of digital assets.',
      price: 19.99,
      category: 'Art',
      status: 'PUBLISHED',
      ownerId: seller.id,
      images: [],
      fileUrl: '/download-placeholder/sample.txt',
      fileName: 'sample.txt',
      fileSize: 1024,
    },
  })
  console.log('Item created:', item.title)

  // 4. Create Transaction
  const transaction = await prisma.transaction.create({
    data: {
      amount: 19.99,
      platformFee: 1.99,
      sellerAmount: 18.00,
      status: 'COMPLETED',
      buyerId: buyer.id,
      sellerId: seller.id,
      itemId: item.id,
    },
  })
  console.log('Transaction created:', transaction.id)

  console.log('Seed success!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
