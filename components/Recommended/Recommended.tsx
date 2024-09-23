'use client';
import React from 'react';
import ProductCard from "@/components/Popular/ui/ProductCard";
import { Carousel, CarouselContent, CarouselItem, CarouselButton } from "@/components/ui/carousel";
import Title from "../ui/Title";

export default function Recommended() {

    type Product = {
        image: string;
        price: string;
        discountedPrice?: string;
        name: string;
        company: string;
    };

    const products: Product[] = [
        { image: '/categories/clothes/d.png', price: '$80.00', name: 'Cashmere Sweater', company: 'Uniqlo' },
        { image: '/categories/shoes/a.png', price: '$100.00', name: 'Air Jordan 3 Retro', company: 'Nike' },
        { image: '/categories/clothes/a.png', price: '$50.00', name: 'Viscose Knit Polo Shirt', company: 'Zara' },
        { image: '/categories/shoes/d.png', price: '$130.00', discountedPrice: '$125.00', name: 'Jumpman MVP', company: 'Adidas' },
        { image: '/categories/shoes/b.png', price: '$110.00', discountedPrice: '$105.00', name: 'Jordan Brooklyn Fleece', company: 'Adidas' },
        { image: '/categories/clothes/b.png', price: '$60.00', name: 'Pique Polo Shirt', company: 'H&M' },
        { image: '/categories/shoes/c.png', price: '$120.00', name: 'Air Jordan 1 Low', company: 'Nike' },
        { image: '/categories/clothes/c.png', price: '$70.00', discountedPrice: '$65.00', name: 'Knit Biker Polo', company: 'Mango' },
    ];

    const [favorites, setFavorites] = React.useState<{ [key: string]: boolean }>({});

    const toggleFavorite = (key: string) => {
        setFavorites(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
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
                                <ProductCard
                                    product={product}
                                    isFavorite={!!favorites[key]}
                                    toggleFavorite={() => toggleFavorite(key)}
                                />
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
