import { prisma } from '@/lib/prisma';
import { Brand } from '@/types/Brand';

export async function getBrands(): Promise<Brand[]> {
  try {
    const brands = await prisma.brand.findMany();
    return brands.map(brand => ({
      id: brand.id,
      name: brand.name,
      profilePicUrl: brand.profilePicUrl || '',
      coverPhotoUrl: brand.coverPhotoUrl || '',
    }));
  } catch (error) {
    console.error('Error fetching brands:', error);
    throw error;
  }
}