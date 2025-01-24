'use client';

import Specifications from '@/components/CategoriesPage/ui/Specifications';
// import { Product } from '@/types/Product';

type Product = {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice: number | null;
  brand: string;
  category: string; 
  type: string;
  size: string[];
  color: string[];
  tags: string[];
  rating: number | null;
  ratingCount: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

type CategoryContentProps = {
  category: string;
  products: Product[];
};

const CategoryContent: React.FC<CategoryContentProps> = ({ category, products }) => {
  return <Specifications category={category} products={products} />;
};

export default CategoryContent;