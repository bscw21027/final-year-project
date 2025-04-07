import { prisma } from '@/lib/prisma';

export async function getReviews(productId: string) {
  try {
    const reviews = await prisma.review.findMany({
      where: { productId },
      orderBy: { date: 'desc' },
    });

    return reviews.map((review) => ({
      ...review,
      date: review.date.toISOString(), 
    }));
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw new Error('Failed to fetch reviews');
  }
}