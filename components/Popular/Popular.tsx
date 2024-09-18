'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, MoveRight } from 'lucide-react';

export default function Popular() {
    const tabs = ['Clothes', 'Shoes', 'Electronics', 'Sports', 'Beauty', 'Furniture'];
    const [activeTab, setActiveTab] = useState(tabs[0]);
    const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});

    type Product = {
        image: string;
        price: string;
        discountedPrice?: string;
        name: string;
        company: string;
    };

    type ProductMap = {
        [key: string]: Product[];
    };

    const products: ProductMap = {
        'Clothes': [
            { image: '/categories/clothes/a.png', price: '$50.00', name: 'Viscose Knit Polo Shirt', company: 'Zara' },
            { image: '/categories/clothes/b.png', price: '$60.00', name: 'Pique Polo Shirt', company: 'H&M' },
            { image: '/categories/clothes/c.png', price: '$70.00', discountedPrice: '$65.00', name: 'Knit Biker Polo', company: 'Mango' },
            { image: '/categories/clothes/d.png', price: '$80.00', name: 'Cashmere Sweater', company: 'Uniqlo' },
        ],
        'Shoes': [
            { image: '/categories/shoes/a.png', price: '$100.00', name: 'Air Jordan 3 Retro', company: 'Nike' },
            { image: '/categories/shoes/b.png', price: '$110.00', discountedPrice: '$105.00', name: 'Jordan Brooklyn Fleece', company: 'Adidas' },
            { image: '/categories/shoes/c.png', price: '$120.00', name: 'Air Jordan 1 Low', company: 'Nike' },
            { image: '/categories/shoes/d.png', price: '$130.00', discountedPrice: '$125.00', name: 'Jumpman MVP', company: 'Adidas' },
        ],
        'Electronics': [
            { image: '/images/electronics1.jpg', price: '$200.00', name: 'Laptop', company: 'Brand K' },
            { image: '/images/electronics2.jpg', price: '$300.00', discountedPrice: '$290.00', name: 'Smartphone', company: 'Brand L' },
            { image: '/images/electronics3.jpg', price: '$400.00', name: 'Tablet', company: 'Brand M' },
            { image: '/images/electronics4.jpg', price: '$500.00', discountedPrice: '$480.00', name: 'Camera', company: 'Brand N' },
        ],
        'Sports': [
            { image: '/images/sports1.jpg', price: '$50.00', name: 'Football', company: 'Brand P' },
            { image: '/images/sports2.jpg', price: '$60.00', discountedPrice: '$55.00', name: 'Basketball', company: 'Brand Q' },
            { image: '/images/sports3.jpg', price: '$70.00', name: 'Tennis Racket', company: 'Brand R' },
            { image: '/images/sports4.jpg', price: '$80.00', discountedPrice: '$75.00', name: 'Golf Clubs', company: 'Brand S' },
        ],
        'Beauty': [
            { image: '/images/beauty1.jpg', price: '$20.00', name: 'Lipstick', company: 'Brand U' },
            { image: '/images/beauty2.jpg', price: '$30.00', discountedPrice: '$28.00', name: 'Foundation', company: 'Brand V' },
            { image: '/images/beauty3.jpg', price: '$40.00', name: 'Mascara', company: 'Brand W' },
            { image: '/images/beauty4.jpg', price: '$50.00', discountedPrice: '$45.00', name: 'Eyeliner', company: 'Brand X' },
        ],
        'Furniture': [
            { image: '/images/furniture1.jpg', price: '$150.00', name: 'Sofa', company: 'Brand Z' },
            { image: '/images/furniture2.jpg', price: '$250.00', discountedPrice: '$240.00', name: 'Chair', company: 'Brand AA' },
            { image: '/images/furniture3.jpg', price: '$350.00', name: 'Table', company: 'Brand BB' },
            { image: '/images/furniture4.jpg', price: '$450.00', discountedPrice: '$430.00', name: 'Bed', company: 'Brand CC' },
        ],
    };

    const toggleFavorite = (index: string) => {
        setFavorites((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    return (
        <div className="my-14">
            <div className="flex items-center justify-between mb-4">
                <div><span className="font-semibold text-2xl">Popular Products</span></div>
                <div>
                    <div className="flex flex-row space-x-2">
                        {tabs.map((tab, index) => (
                            <div
                                key={index}
                                className={`px-4 py-1.5 rounded-full border-2 cursor-pointer ${activeTab === tab ? 'bg-primary text-white border-primary' : 'border-primary'}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                <div><span className="text-md font-semibold">{tab}</span></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products[activeTab].map((product, index) => (
                    <div key={index}>
                        <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer rounded-xl relative w-full h-64 p-4 flex items-center justify-center">
                            <div className="relative w-full h-full">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    layout="fill"
                                    objectFit="contain"
                                    className="rounded-lg"
                                />
                                <div
                                    className="absolute top-0 right-0 rounded-full p-2 bg-[#FAFAFA] cursor-pointer"
                                    onClick={() => toggleFavorite(`${activeTab}-${index}`)}
                                >
                                    <Heart
                                        className={` ${favorites[`${activeTab}-${index}`] ? 'text-red-500' : 'text-primary hover:text-red-700'}`}
                                        strokeWidth={1.5}
                                        fill={favorites[`${activeTab}-${index}`] ? 'red' : 'none'}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="mt-2">
                            {product.discountedPrice ? (
                                <div className="text-md font-semibold">
                                    <span className="text-primary">{product.discountedPrice}</span>
                                    <span className="ml-2 line-through text-gray-400">{product.price}</span>
                                </div>
                            ) : (
                                <div className="text-md font-semibold">{product.price}</div>
                            )}
                            <div className="text-md font-semibold">{product.name}</div>
                            <div className="text-sm text-gray-600">{product.company}</div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='mt-10 flex flex-row items-center justify-between'>
                <div className='text-gray-500 flex flex-col text-lg leading-tight'>
                    <div><span>1604 trending products</span></div>
                    <div><span>in 6 categories</span></div>
                </div>
                <div>
                    <button className='bg-primary text-white px-20 py-3 rounded-full flex items-center group'>
                        See All 
                        <MoveRight className='ml-2 transition-transform duration-300 transform group-hover:translate-x-1' />
                    </button>
                </div>
            </div>
        </div>
    );
}