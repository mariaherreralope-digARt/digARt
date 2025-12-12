import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding/Updating users...')

  const password = await bcrypt.hash('password123', 10)

  // Buyer
  const buyer = await prisma.user.upsert({
    where: { email: 'buyer@test.com' },
    update: { role: 'USER', password }, // Ensure password matches
    create: {
      email: 'buyer@test.com',
      name: 'Buyer',
      password,
      role: 'USER',
    },
  })
  console.log('✅ User ready:', buyer.email, '| Role:', buyer.role)

  // Seller
  const seller = await prisma.user.upsert({
    where: { email: 'seller@test.com' },
    update: { role: 'SELLER', password },
    create: {
      email: 'seller@test.com',
      name: 'Seller',
      password,
      role: 'SELLER',
    },
  })
  console.log('✅ User ready:', seller.email, '| Role:', seller.role)

  // Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: { role: 'ADMIN', password },
    create: {
      email: 'admin@test.com',
      name: 'Admin',
      password,
      role: 'ADMIN',
    },
  })
  console.log('✅ User ready:', admin.email, '| Role:', admin.role)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
