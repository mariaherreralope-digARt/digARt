import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  try {
    console.log('🔄 Updating user roles...')

    // Update Seller
    try {
      const seller = await prisma.user.update({
        where: { email: 'seller@test.com' },
        data: { role: 'SELLER' },
      })
      console.log('✅ Updated seller role for:', seller.email)
    } catch (e) {
      console.log('⚠️ Could not update seller (might not exist yet):', e)
    }

    // Update Admin
    try {
      const admin = await prisma.user.update({
        where: { email: 'admin@test.com' },
        data: { role: 'ADMIN' },
      })
      console.log('✅ Updated admin role for:', admin.email)
    } catch (e) {
      console.log('⚠️ Could not update admin (might not exist yet):', e)
    }

  } catch (error) {
    console.error('❌ Error updating roles:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
