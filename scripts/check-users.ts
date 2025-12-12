import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  const users = await prisma.user.findMany({
    where: { email: { in: ['buyer@test.com', 'seller@test.com', 'admin@test.com'] } },
    select: { email: true, role: true }
  })
  console.log(JSON.stringify(users, null, 2))
}
main().finally(() => prisma.$disconnect())
