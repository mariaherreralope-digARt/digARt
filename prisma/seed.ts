import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
      bio: 'Platform administrator',
    },
  })
  console.log('✅ Created admin user:', admin.email)

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password: userPassword,
      name: 'Regular User',
      role: 'USER',
      bio: 'A regular platform user',
    },
  })
  console.log('✅ Created regular user:', user.email)

  // Create seller user
  const sellerPassword = await bcrypt.hash('seller123', 10)
  const seller = await prisma.user.upsert({
    where: { email: 'seller@example.com' },
    update: {},
    create: {
      email: 'seller@example.com',
      password: sellerPassword,
      name: 'Seller User',
      role: 'SELLER',
      bio: 'A platform seller',
    },
  })
  console.log('✅ Created seller user:', seller.email)

  // Create sample items
  const item1 = await prisma.item.create({
    data: {
      title: 'Premium Digital Course',
      description: 'Learn advanced web development techniques',
      price: 99.99,
      category: 'Education',
      status: 'PUBLISHED',
      images: [],
      ownerId: user.id,
    },
  })
  console.log('✅ Created item:', item1.title)

  const item2 = await prisma.item.create({
    data: {
      title: 'Design Template Pack',
      description: 'Professional UI/UX templates for your projects',
      price: 49.99,
      category: 'Design',
      status: 'PUBLISHED',
      images: [],
      ownerId: user.id,
    },
  })
  console.log('✅ Created item:', item2.title)

  console.log('🎉 Database seeded successfully!')
  console.log('\nTest accounts:')
  console.log('Admin: admin@example.com / admin123')
  console.log('Seller: seller@example.com / seller123')
  console.log('User: user@example.com / user123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
