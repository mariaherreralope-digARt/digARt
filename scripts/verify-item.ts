import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  const items = await prisma.item.findMany({
    where: { title: 'Automated Test Item' },
    include: { owner: { select: { email: true } } }
  })
  console.log(JSON.stringify(items, null, 2))
}
main().finally(() => prisma.$disconnect())
