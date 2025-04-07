'use server';

import { prisma } from '@/lib/prisma';

export async function addReview({
  productId,
  userId,
  name,
  avatar,
  rating,
  comment,
}: {
  productId: string;
  userId: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}) {
  try {
    // Check if the user has already reviewed the product
    const existingReview = await prisma.review.findFirst({
      where: {
        productId,
        userId,
      },
    });

    if (existingReview) {
      throw new Error('You have already reviewed this product.');
    }

    // Create a new review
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
    if (error instanceof Error) {
      console.error('Error adding review:', error.message);
      throw new Error(error.message);
    } else {
      console.error('Error adding review:', error);
      throw new Error('Failed to add review');
    }
  }
}