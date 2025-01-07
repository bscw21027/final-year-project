import { getProductsByTag } from '@/actions/getProductsByTag';
import Popular from '@/components/Popular/Popular';

export default async function PopularProducts() {
  const products = await getProductsByTag('Popular');

  return <Popular products={products} />;
}