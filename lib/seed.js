const { PrismaClient } = require('@prisma/client');
const fs = require('fs').promises;

const prisma = new PrismaClient();

async function main() {
  const data = JSON.parse(await fs.readFile('../data/data.json', 'utf-8'));

  for (const category of data) {
    const { products, slug } = category; // Use slug to find the category

    // Find the category by its slug
    const existingCategory = await prisma.category.findUnique({
      where: { slug },
    });

    if (!existingCategory) {
      console.log(`Category with slug "${slug}" not found. Skipping...`);
      continue;
    }

    // Add new products to the existing category
    for (const product of products) {
      const createdProduct = await prisma.product.create({
        data: {
          ...product,
          categoryId: existingCategory.id, // Link to the existing category
        },
      });
      console.log(`Added product: ${createdProduct.name} to category: ${slug}`);
    }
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
