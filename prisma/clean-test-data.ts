
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Cleaning up test data...')

  const buyerEmail = 'buyer-test@example.com'
  const sellerEmail = 'seller-test@example.com'

  const buyer = await prisma.user.findUnique({ where: { email: buyerEmail } })
  const seller = await prisma.user.findUnique({ where: { email: sellerEmail } })

  if (buyer) {
    // Delete transactions as buyer
    await prisma.transaction.deleteMany({
      where: { buyerId: buyer.id }
    })
    console.log('Deleted buyer transactions')
  }

  if (seller) {
    // Delete items owned by seller (cascade should handle transactions, but we did explicit above just in case)
    // Note: Transaction has itemId relation, so deleting item might fail if transactions exist. 
    // But we deleted buyer transactions. There might be other transactions? 
    // Safer to delete transactions where sellerId is seller.id too.
    await prisma.transaction.deleteMany({
      where: { sellerId: seller.id }
    })

    await prisma.item.deleteMany({
      where: { ownerId: seller.id }
    })
    console.log('Deleted seller items')
  }

  console.log('Cleanup success!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
