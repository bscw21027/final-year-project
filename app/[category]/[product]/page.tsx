import { getProduct } from '@/actions/getProduct';
import Product from '@/components/ProductPage/Product';

type PageProps = {
  params: {
    product: string;
  };
};

export default async function Page({ params }: PageProps) {
  const product = await getProduct(params.product);

  return <Product product={product} />;
}