import { prisma } from '../lib/prisma';

async function checkProductCategories() {
  const categories = await prisma.category.findMany();
  const categoryIds = new Set(categories.map(c => c.id));
  const products = await prisma.product.findMany();

  let missing = 0;
  for (const product of products) {
    if (!product.categoryId || !categoryIds.has(product.categoryId)) {
      console.log(`Product ${product.id} (${product.name}) has invalid or missing categoryId: ${product.categoryId}`);
      missing++;
    }
  }
  if (missing === 0) {
    console.log('All products have valid categoryId values.');
  } else {
    console.log(`${missing} products have invalid or missing categoryId values.`);
  }
}

async function printProductCategoryPairs() {
  const categories = await prisma.category.findMany();
  const categoryMap = new Map(categories.map(c => [c.id, c.name]));
  const products = await prisma.product.findMany();

  let mismatches = 0;
  for (const product of products) {
    const catName = product.categoryId ? categoryMap.get(product.categoryId) : null;
    if (catName) {
      console.log(`Product: ${product.name} | categoryId: ${product.categoryId} | Category: ${catName}`);
    } else {
      console.warn(`Product: ${product.name} | categoryId: ${product.categoryId} | Category: NOT FOUND`);
      mismatches++;
    }
  }
  if (mismatches === 0) {
    console.log('All products have matching categories.');
  } else {
    console.log(`${mismatches} products have categoryId values that do not match any category.`);
  }
}

checkProductCategories()
  .then(() => printProductCategoryPairs())
  .then(() => prisma.$disconnect());
