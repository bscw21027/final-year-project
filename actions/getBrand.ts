import { prisma } from '@/lib/prisma';

export async function getBrand(brandName: string) {
  const brand = await prisma.brand.findUnique({
    where: { name: brandName },
  });

  if (!brand) {
    throw new Error('Brand not found');
  }

  return brand;
}