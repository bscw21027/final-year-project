import { prisma } from '@/lib/prisma';

type Product = {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice: number | null;
  brand: string;
  category: string; // Include the category name as a string
  type: string;
  size: string[];
  color: string[];
  tags: string[];
  rating: number | null;
  ratingCount: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
};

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