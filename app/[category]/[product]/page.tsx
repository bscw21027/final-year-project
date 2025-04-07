import { getProduct } from '@/actions/getProduct';
import { getReviews } from '@/actions/getReviews';
import Tabs from '@/components/ProductPage/ui/Tabs';
import Product from '@/components/ProductPage/Product';
import Recommended from '@/components/Recommended/Recommended';

type PageProps = {
  params: {
    product: string;
  };
};

export default async function Page({ params }: PageProps) {
  const product = await getProduct(params.product);
  const reviews = await getReviews(product.id); 

  return (
    <>
      <Product product={product} />
      <Tabs product={product} reviews={reviews} /> 
      <Recommended />
    </>
  );
}