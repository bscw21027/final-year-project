import { prisma } from '@/lib/prisma';
import { Brand } from '@/types/Brand';

export async function getBrandByName(name: string): Promise<Brand | null> {
  try {
    // Normalize the brand name by converting it to lowercase and replacing hyphens with spaces
    const normalizedName = name.toLowerCase().replace(/-/g, ' ');

    const brand = await prisma.brand.findFirst({
      where: { name: { equals: normalizedName, mode: 'insensitive' } },
    });

    if (!brand) {
      return null;
    }

    return {
      id: brand.id,
      name: brand.name,
      profilePicUrl: brand.profilePicUrl || '',
      coverPhotoUrl: brand.coverPhotoUrl || '',
    };
  } catch (error) {
    console.error('Error fetching brand by name:', error);
    throw error;
  }
}