const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixProductCategories() {
  try {
    const categories = await prisma.category.findMany();
    if (categories.length === 0) {
      console.error('No categories found in the database.');
      return;
    }
    const categoryIds = new Set(categories.map(c => c.id));
    const products = await prisma.product.findMany();
    let fixed = 0;
    for (const product of products) {
      if (!product.categoryId || !categoryIds.has(product.categoryId)) {
        // Assign a random valid categoryId
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        await prisma.product.update({
          where: { id: product.id },
          data: { categoryId: randomCategory.id },
        });
        console.log(`Fixed product ${product.id} (${product.name}): set categoryId to ${randomCategory.id} (${randomCategory.name})`);
        fixed++;
      }
    }
    if (fixed === 0) {
      console.log('All products already have valid categoryId values.');
    } else {
      console.log(`Fixed ${fixed} products with invalid or missing categoryId values.`);
    }
  } catch (error) {
    console.error('Error fixing product categories:', error);
  } finally {
    await prisma.$disconnect();
  }
}

fixProductCategories();
