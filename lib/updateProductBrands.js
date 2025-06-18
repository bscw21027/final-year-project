const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Map each category to a list of possible brands
const categoryBrandMap = {
  clothes: ["Fitted"],
  shoes: ["Nike"],
  furniture: ["Ikea"],
  electronics: ["Samsung", "Apple"],
  sports: ["Nike"],
  beauty: ["L'Oréal"]
};

async function updateProductBrands() {
  try {
    const products = await prisma.product.findMany({
      include: { category: true }
    });

    for (const product of products) {
      const category = product.category ? product.category.name.toLowerCase() : null;
      if (category && categoryBrandMap[category]) {
        const brands = categoryBrandMap[category];
        const brand = brands[Math.floor(Math.random() * brands.length)];
        await prisma.product.update({
          where: { id: product.id },
          data: { brand }
        });
        console.log(`Updated product ${product.id} (${category}) to brand "${brand}"`);
      } else {
        console.warn(`Product ${product.id} has unknown or missing category`);
      }
    }

    console.log('Product brands updated successfully.');
  } catch (error) {
    console.error('Error updating product brands:', error);
  } finally {
    await prisma.$disconnect();
  }
}

updateProductBrands()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
