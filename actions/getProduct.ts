import { prisma } from '@/lib/prisma';
import { getBrand } from './getBrand';

export async function getProduct(urlName: string) {
  const name = urlName.replace(/-/g, ' ');

  const product = await prisma.product.findFirst({
    where: {
      name: {
        equals: name,
        mode: 'insensitive',
      },
    },
    include: {
      category: true,
    },
  });

  if (!product) {
    throw new Error('Product not found');
  }

  const brand = await getBrand(product.brand);

  return {
    ...product,
    mainImage: product.images[0], // Assuming the first image is the main image
    brandImage: brand.profilePicUrl, // Include the brand image
  };
}