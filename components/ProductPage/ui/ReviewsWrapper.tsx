import Reviews from './Reviews';
import { getReviews } from '@/actions/getReviews';

export default async function ReviewsWrapper({ productId }: { productId: string }) {
  const initialReviews = (await getReviews(productId)).map((review) => ({
    ...review,
    date: review.date.toISOString(),
  }));

  return <Reviews productId={productId} initialReviews={initialReviews} />;
}