import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const query = '0101210010'
async function main(query) {
  const goods = await prisma.hsGoods.findUnique({
    where: {
      hsCode: query,
    },
  });

  console.log(goods);
}

main(query)
  .catch(console.error)
  .finally(() => prisma.$disconnect());
