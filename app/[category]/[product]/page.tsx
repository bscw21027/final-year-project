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
  if (!product) {
    // Show a not found message or redirect
    return <div>Product not found.</div>;
  }
  const reviews = await getReviews(product.id); 

  return (
    <>
      <Product product={product} />
      <Tabs product={product} reviews={reviews} /> 
      <Recommended />
    </>
  );
}