import React from 'react';
import ProductCard from '@/components/CategoriesPage/ui/ProductCard';
import Link from 'next/link';

type Product = {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice?: number | null;
  brand: string;
  category: string;
};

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