import { prisma } from '@/lib/prisma';

import { Product } from '@/types/Product';

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  try {
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug },
      include: {
        products: true, // Include products for the category
      },
    });

    if (!category) {
      throw new Error('Category not found');
    }

    return category.products.map(product => ({
      ...product,
      mainImage: product.images[0] || '', // Get the first image as the main image
      images: product.images,
      category: category.name, // Include the category name
    }));
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
}