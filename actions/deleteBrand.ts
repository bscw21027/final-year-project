"use server";
import { prisma } from '@/lib/prisma';

export async function deleteBrand(brandId: string) {
  try {
    await prisma.brand.delete({ where: { id: brandId } });
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
