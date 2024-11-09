'use client';
import React from 'react';
import ProductCard from "@/components/Popular/ui/ProductCard";
import { Carousel, CarouselContent, CarouselItem, CarouselButton } from "@/components/ui/carousel";
import Title from "../ui/Title";
import { useFavoritesStore } from '@/store/favorites';
import Link from 'next/link';

export default function Recommended() {

    type Product = {
        image: string;
        price: string;
        discountedPrice?: string;
        name: string;
        company: string;
        category: string;
    };

    const products: Product[] = [
        { image: '/categories/clothes/d.png', price: '$80.00', name: 'Cashmere Sweater', company: 'Uniqlo', category: 'clothes' },
        { image: '/categories/shoes/a.png', price: '$100.00', name: 'Air Jordan 3 Retro', company: 'Nike', category: 'shoes' },
        { image: '/categories/clothes/a.png', price: '$50.00', name: 'Viscose Knit Polo Shirt', company: 'Zara', category: 'clothes' },
        { image: '/categories/shoes/d.png', price: '$130.00', discountedPrice: '$125.00', name: 'Jumpman MVP', company: 'Adidas', category: 'shoes' },
        { image: '/categories/shoes/b.png', price: '$110.00', discountedPrice: '$105.00', name: 'Jordan Brooklyn Fleece', company: 'Adidas', category: 'shoes' },
        { image: '/categories/clothes/b.png', price: '$60.00', name: 'Pique Polo Shirt', company: 'H&M', category: 'clothes' },
        { image: '/categories/shoes/c.png', price: '$120.00', name: 'Air Jordan 1 Low', company: 'Nike', category: 'shoes' },
        { image: '/categories/clothes/c.png', price: '$70.00', discountedPrice: '$65.00', name: 'Knit Biker Polo', company: 'Mango', category: 'clothes' },
    ];

    const { favorites, toggleFavorite } = useFavoritesStore();

    const formatProductName = (name: string) => {
        return name.toLowerCase().replace(/\s+/g, '-');
    };

    return (
        <div className="mb-8">
            <div className="my-4"><Title title={'Recommended For You'} /></div>
            <Carousel className="relative">
                <CarouselContent className="flex">
                    {products.map((product, index) => {
                        const key = `product-${index}`;
                        return (
                            <CarouselItem key={key} className="flex-[0_0_25%]">
                                <Link href={`/${product.category}/${formatProductName(product.name)}`}>
                                    <ProductCard
                                        product={product}
                                        isFavorite={!!favorites[key]}
                                        toggleFavorite={() => toggleFavorite(key)}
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