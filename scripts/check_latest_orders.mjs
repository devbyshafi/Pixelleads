import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log("=== Latest Regular Orders ===");
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
    include: { items: true, payments: true }
  });
  console.log(JSON.stringify(orders, null, 2));

  console.log("\n=== Latest Custom Order Requests ===");
  const customOrders = await prisma.customOrderRequest.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });
  console.log(JSON.stringify(customOrders, null, 2));
}

main().catch(console.error).finally(() => prisma.$disconnect());
