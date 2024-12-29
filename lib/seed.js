const { PrismaClient } = require('@prisma/client');
const fs = require('fs').promises;

const prisma = new PrismaClient();

async function main() {
  const data = JSON.parse(await fs.readFile('../data/data.json', 'utf-8'));

  for (const category of data) {
    const { products, ...categoryData } = category;

    const createdCategory = await prisma.category.create({
      data: {
        ...categoryData,
        products: {
          create: products.map(product => ({
            ...product,
            images: {
              create: product.images,
            },
          })),
        },
      },
    });

    console.log(`Created category: ${createdCategory.name}`);
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
