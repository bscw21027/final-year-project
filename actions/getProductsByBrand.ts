import { prisma } from '@/lib/prisma';

function capitalizeFirstLetter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

type Product = {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice: number | null;
  brand: string;
  category: {
    id: string;
    name: string;
  } | null;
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

export async function getProductsByBrand(brandName: string): Promise<Product[]> {
  try {
    const capitalizedBrandName = capitalizeFirstLetter(brandName);

    const products = await prisma.product.findMany({
      where: {
        brand: { equals: brandName, mode: 'insensitive' },
      },
      include: {
        category: true,
      },
    });

    if (products.length === 0) {
      console.warn(`No products found for brand: ${capitalizedBrandName}`);
    }

    const mappedProducts = products.map(product => ({
      id: product.id,
      name: product.name,
      mainImage: product.images[0] || '', // Get the first image as the main image
      images: product.images,
      price: product.price,
      discountPrice: product.discountPrice,
      brand: product.brand,
      category: product.category ? {
        id: product.category.id,
        name: product.category.name,
      } : null,
      type: product.type,
      size: product.size,
      color: product.color,
      tags: product.tags,
      rating: product.rating,
      ratingCount: product.ratingCount,
      featured: product.featured,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }));

    return mappedProducts;
  } catch (error) {
    console.error('Error fetching products by brand:', error);
    throw error;
  }
}