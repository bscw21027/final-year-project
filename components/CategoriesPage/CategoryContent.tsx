'use client';

import Specifications from '@/components/CategoriesPage/ui/Specifications';
import { Product } from '@/types/product';

type CategoryContentProps = {
  category: string;
  products: Product[];
};

const CategoryContent: React.FC<CategoryContentProps> = ({ category, products }) => {
  return <Specifications category={category} products={products} />;
};

export default CategoryContent;