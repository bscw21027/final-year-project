import { getProductsByCategory } from '@/actions/getProductsByCategory';
import CategoryContent from '@/components/CategoriesPage/CategoryContent';
import CategoryHeroImage from '@/components/CategoriesPage/ui/CategoryHeroImage';

type CategoryPageProps = {
  params: {
    category: string;
  };
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params;
  const products = await getProductsByCategory(category);

  return (
    <div className='space-y-6 mt-2 mb-12'>
      <CategoryHeroImage />
      <CategoryContent category={category} products={products} />
    </div>
  );
}