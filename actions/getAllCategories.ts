import { prisma } from '@/lib/prisma';

export async function getAllCategories() {
  return await prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: { name: 'asc' },
  });
}
