import { prisma } from '@/lib/prisma';

export async function addReview(data: {
  productId: string;
  userId: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}) {
  const { productId, userId, name, avatar, rating, comment } = data;

  try {
    const review = await prisma.review.create({
      data: {
        productId,
        userId,
        name,
        avatar,
        rating,
        comment,
      },
    });

    return review;
  } catch (error) {
    console.error('Error adding review:', error);
    throw new Error('Failed to add review');
  }
}