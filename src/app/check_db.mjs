import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const datasets = await prisma.dataset.findMany({
    where: { status: "PUBLISHED" },
    select: { id: true, slug: true, title: true, status: true }
  });
  console.log(JSON.stringify(datasets, null, 2));
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
