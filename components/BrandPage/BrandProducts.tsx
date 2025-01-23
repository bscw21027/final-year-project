'use client';

import React, { useState } from 'react';
import BrandProductCard from '@/components/BrandPage/ui/BrandProductCard';
import { BrandProduct } from '@/types/BrandProduct';

type BrandProductsProps = {
  products: BrandProduct[];
};

const BrandProducts: React.FC<BrandProductsProps> = ({ products }) => {
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});

  const toggleFavorite = (productId: string) => {
    setFavorites(prevFavorites => ({
      ...prevFavorites,
      [productId]: !prevFavorites[productId],
    }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(product => (
        <BrandProductCard
          key={product.id}
          product={product}
          isFavorite={!!favorites[product.id]}
          toggleFavorite={() => toggleFavorite(product.id)}
        />
      ))}
    </div>
  );
};

export default BrandProducts;