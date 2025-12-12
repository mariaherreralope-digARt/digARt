import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  const buyer = await prisma.user.findUnique({ where: { email: 'buyer@test.com' } })
  console.log('Buyer Role:', buyer?.role)
  const seller = await prisma.user.findUnique({ where: { email: 'seller@test.com' } })
  console.log('Seller Role:', seller?.role)
  const admin = await prisma.user.findUnique({ where: { email: 'admin@test.com' } })
  console.log('Admin Role:', admin?.role)
}
main().finally(() => prisma.$disconnect())
