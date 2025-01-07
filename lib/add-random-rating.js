const { PrismaClient } = require('@prisma/client');
const fs = require('fs').promises;

const prisma = new PrismaClient();

async function addRandomRatings() {
  try {
    const products = await prisma.product.findMany();

    for (const product of products) {
      // Generate a random rating between 3 and 5
      const randomRating = (Math.random() * 2 + 3).toFixed(1); // Random rating between 3 and 5
      // Generate a random number of ratings (between 1 and 100)
      const randomRatingCount = Math.floor(Math.random() * 100) + 1; // Random rating count between 1 and 100

      const updatedProduct = await prisma.product.update({
        where: { id: product.id },
        data: {
          rating: parseFloat(randomRating),
          ratingCount: randomRatingCount, // Update the new field
        },
      });

      console.log(`Updated product: ${updatedProduct.name} with rating: ${updatedProduct.rating} and rating count: ${updatedProduct.ratingCount}`);
    }

    console.log('Random ratings and rating counts updated for all products.');
  } catch (err) {
    console.error('Error adding ratings:', err);
  }
}

addRandomRatings()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
