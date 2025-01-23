import React from 'react';
import ProductCard from '@/components/CategoriesPage/ui/ProductCard';
import Link from 'next/link';
import { Product } from '@/types/Product';

type ProductGridProps = {
  products: Product[];
  favorites: { [key: string]: boolean };
  toggleFavorite: (id: string) => void;
  activeTab: string;
};

const formatProductName = (name: string) => {
  return name.toLowerCase().replace(/\s+/g, '-');
};

const ProductGrid: React.FC<ProductGridProps> = ({ products, favorites, toggleFavorite, activeTab }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => {
        const key = product.id;
        return (
          <Link key={key} href={`/${product.category}/${formatProductName(product.name)}`}>
            <ProductCard
              product={product}
              isFavorite={favorites[product.id]}
              toggleFavorite={() => toggleFavorite(product.id)}
            />
          </Link>
        );
      })}
    </div>
  );
};

export default ProductGrid;