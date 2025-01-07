import { prisma } from '@/lib/prisma';

export async function getDiscountedProducts() {
  try {
    const products = await prisma.product.findMany({
      where: {
        discountPrice: {
          not: null,
        },
      },
      include: {
        category: true, // Include the category relation
      },
    });

    return products.map(product => ({
      ...product,
      mainImage: product.images[0] || '', // Get the first image as the main image
      category: product.category ? product.category.name : '', // Include the category name
    }));
  } catch (error) {
    console.error('Error fetching discounted products:', error);
    throw error;
  }
}