const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Verifying database connection...\n');

  const userCount = await prisma.user.count();
  const itemCount = await prisma.item.count();

  console.log(`✅ Database connected successfully!`);
  console.log(`📊 Users in database: ${userCount}`);
  console.log(`📦 Items in database: ${itemCount}`);

  const users = await prisma.user.findMany({
    select: {
      email: true,
      role: true,
      name: true,
    }
  });

  console.log('\n👥 Users:');
  users.forEach(user => {
    console.log(`  - ${user.email} (${user.role})`);
  });
}

main()
  .catch((e) => {
    console.error('❌ Database connection failed:', e.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
