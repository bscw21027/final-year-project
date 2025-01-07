import { getProductsByTag } from '@/actions/getProductsByTag';
import NewArrivals from '@/components/NewArrivals/NewArrivals';

export default async function NewArrivalsProducts() {
  const products = await getProductsByTag('New Arrivals');

  return <NewArrivals products={products} />;
}