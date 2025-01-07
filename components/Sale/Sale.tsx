'use client';

import React from 'react';
import ProductCard from "@/components/CategoriesPage/ui/ProductCard";
import { Carousel, CarouselContent, CarouselItem, CarouselButton } from "@/components/ui/carousel";
import { useFavoritesStore } from "@/store/favorites";
import Title from "../ui/Title";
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

type SaleProps = {
  products: Product[];
};

export default function Sale({ products }: SaleProps) {
  const { favorites, toggleFavorite } = useFavoritesStore();

  const formatProductName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <div className="mb-8 mt-12">
      <div className="my-4"><Title title={'Sale Products'} /></div>
      <Carousel className="relative">
        <CarouselContent className="flex">
          {products.map((product, index) => {
            const key = `product-${index}`;
            return (
              <CarouselItem key={key} className="flex-[0_0_25%]">
                <Link href={`/${product.category}/${formatProductName(product.name)}`}>
                  <ProductCard
                    product={product}
                    isFavorite={!!favorites[product.id]}
                    toggleFavorite={() => toggleFavorite(product.id)}
                  />
                </Link>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <div className="flex justify-end items-center mt-4 space-x-2">
          <CarouselButton direction="prev" />
          <CarouselButton direction="next" />
        </div>
      </Carousel>
    </div>
  );
}