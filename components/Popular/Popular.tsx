'use client';

import React, { useEffect } from 'react';
import Header from '../ui/Title';
import Tabs from './ui/Tabs';
import ProductGrid from './ui/ProductGrid';
import Footer from './ui/Footer';
import { usePopularStore } from '@/store/popularStore';
import { useFavoritesStore } from '@/store/favorites';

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

type PopularProps = {
  products: Product[];
};

export default function Popular({ products }: PopularProps) {
  const tabs = ['Clothes', 'Shoes', 'Electronics', 'Sports', 'Beauty', 'Furniture'];

  const { activeTab, setActiveTab } = usePopularStore();
  const { favorites, toggleFavorite } = useFavoritesStore();

  useEffect(() => {
    if (!activeTab) {
      setActiveTab(tabs[0]); 
    }
  }, [activeTab, setActiveTab, tabs]);


  const formatProductName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  const filteredProducts = products
    .filter(product => {
      return product.category && activeTab && product.category.toLowerCase() === activeTab.toLowerCase();
    })
    .slice(0, 4); 

  return (
    <div className="my-14">
      <div className='flex flex-row justify-between items-center my-4'>
        <Header title={'Popular Products'} />
        <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <ProductGrid products={filteredProducts} favorites={favorites} toggleFavorite={toggleFavorite} activeTab={activeTab} />
      <Footer />
    </div>
  );
}