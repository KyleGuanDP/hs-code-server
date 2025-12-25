import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.hsGoods.create({
    data: {
      hsCode: '0101210010',
      goodsName: '改良种用濒危野马',
      declareElements:
        '0:品牌类型;1:出口享惠情况;2:是否改良种用;3:品种;4:GTIN;5:CAS;6:其他',

      unitLegal1: '千克',
      unitLegal2: '头',

      rateMfnImport: 0,
      rateGeneralImport: 0,
      rateProvisional: null,
      rateExcise: 0,
      rateExportDuty: 0,
      rateExportRebate: 0,
      rateVat: 9,

      customsSupervision: 'AFEB',
      ciqCategory: 'P/Q',
    },
  });

  console.log(result);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
