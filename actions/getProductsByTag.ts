import { prisma } from '@/lib/prisma';

export async function getProductsByTag(tag: string) {
  try {
    const products = await prisma.product.findMany({
      where: {
        tags: {
          has: tag,
        },
      },
      
      include: {
        category: true, 
      },
    });

    return products.map(product => ({
      ...product,
      mainImage: product.images[0] || '', 
      category: product.category ? product.category.name : '', 
    }));
  } catch (error) {
    console.error('Error fetching products by tag:', error);
    throw error;
  }
}