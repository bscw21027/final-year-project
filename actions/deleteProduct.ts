"use server";
import { prisma } from '@/lib/prisma';

export async function deleteProduct(productId: string) {
  try {
    await prisma.product.delete({ where: { id: productId } });
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
