'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import ImageGallery from './ui/ImageGallery';
import ColorSelector from './ui/ColorSelector';
import SizeSelector from './ui/SizeSelector';
import AddToCartButton from './ui/AddToCartButton';
import { useProductStore } from '@/store/productStore';
import HeartButton from './ui/HeartButton';
import Ratings from './ui/Ratings';
import Tabs from './ui/Tabs';
import Recommended from '../Recommended/Recommended';

const productData = {
    name: 'Air Jordan 3 Retro "Cement Grey"',
    category: 'Shoes',
    price: 4800,
    rating: 4.5, 
    images: [
        '/products/shoes/g.jpeg',
        '/products/shoes/a.jpeg',
        '/products/shoes/b.jpeg',
        '/products/shoes/c.jpeg',
        '/products/shoes/d.jpeg',
        '/products/shoes/e.jpeg',
        '/products/shoes/f.jpeg',
        '/products/shoes/i.jpeg',
        '/products/shoes/j.jpeg',
    ],
    specifications: {
        Logo: '/brands/nike.png',
        Color: ['Black', 'White', 'Grey'],
        Sizes: ['40', '41', '42', '43', '44', '45'],
    },
};

export default function Product() {
    const {
        selectedImage,
        selectedSize,
        selectedColor,
        isHeartRed,
        isAddedToCart,
        setSelectedImage,
        setSelectedSize,
        setSelectedColor,
        toggleHeart,
        setAddedToCart,
    } = useProductStore();

    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        setSelectedImage(productData.images[0]);
    }, []);

    useEffect(() => {
        const color = searchParams.get('color');
        const size = searchParams.get('size');
        if (color) setSelectedColor(color);
        if (size) setSelectedSize(size);
    }, [searchParams]);

    const handleThumbnailClick = (image: string) => {
        setSelectedImage(image);
    };

    const handleMouseEnter = (image: string) => {
        setSelectedImage(image);
    };

    const handleSizeClick = (size: string) => {
        setSelectedSize(size);
        const params = new URLSearchParams(searchParams.toString());
        params.set('size', size);
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleColorClick = (color: string) => {
        setSelectedColor(color);
        const params = new URLSearchParams(searchParams.toString());
        params.set('color', color);
        router.push(`${pathname}?${params.toString()}`);
    };

    const handleHeartClick = () => {
        toggleHeart();
    };

    const handleAddToCartClick = () => {
        setAddedToCart(true);
        setTimeout(() => {
            setAddedToCart(false);
        }, 2000); // Reset after 2 seconds
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-IN', { maximumSignificantDigits: 3 }).format(price);
    };

    return (
        <div>
            <div className="grid grid-cols-2 my-4">
                <ImageGallery
                    images={productData.images}
                    selectedImage={selectedImage}
                    onThumbnailClick={handleThumbnailClick}
                    onMouseEnter={handleMouseEnter}
                />
                <div className="ps-20 w-full">
                    <div>
                        <div className="flex flex-col items-start">
                            <Image className='mb-4' src={productData.specifications.Logo} alt="Brand Logo" width={70} height={60} />
                            <div><span className='text-2xl font-semibold'>{productData.name}</span></div>
                            <div><span className='font-semibold text-md'>{productData.category}</span></div>
                        </div>
                        <div className='my-2'><Ratings rating={productData.rating} size={6} /></div>
                        <div className='mt-12'>
                            <span className='text-4xl font-semibold'><span className='text-xl'>Rs.</span>{formatPrice(productData.price)}</span>
                        </div>
                        <div className='mt-12'>
                            <ColorSelector
                                colors={productData.specifications.Color}
                                selectedColor={selectedColor}
                                onColorClick={handleColorClick}
                            />
                            <SizeSelector
                                sizes={productData.specifications.Sizes}
                                selectedSize={selectedSize}
                                onSizeClick={handleSizeClick}
                            />
                            <div className='mt-8 flex flex-row items-center justify-center space-x-1'>
                                <AddToCartButton
                                    isAddedToCart={isAddedToCart}
                                    onClick={handleAddToCartClick}
                                />
                                <HeartButton
                                    isHeartRed={isHeartRed}
                                    onClick={handleHeartClick}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-12 mb-6'>
                <Tabs />
            </div>
            <div className='mt-8'>
                <Recommended />
            </div>
        </div>
    );
}