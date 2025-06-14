'use client';

import React, { useState } from 'react';
import BrandProductCard from '@/components/BrandPage/ui/BrandProductCard';
import { BrandProduct } from '@/types/BrandProduct';

type BrandProductsProps = {
  products: BrandProduct[];
};

const BrandProducts: React.FC<BrandProductsProps> = ({ products }) => {
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const [productList, setProductList] = useState(products);

  const toggleFavorite = (productId: string) => {
    setFavorites(prevFavorites => ({
      ...prevFavorites,
      [productId]: !prevFavorites[productId],
    }));
  };

  const handleDelete = (id: string) => {
    setProductList(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {productList.map(product => (
        <BrandProductCard
          key={product.id}
          product={product}
          isFavorite={!!favorites[product.id]}
          toggleFavorite={() => toggleFavorite(product.id)}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default BrandProducts;