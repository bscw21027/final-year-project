import { getDiscountedProducts } from '@/actions/getDiscountedProducts';
import Sale from '@/components/Sale/Sale';

export default async function SaleProducts() {
  const products = await getDiscountedProducts();

  return <Sale products={products} />;
}