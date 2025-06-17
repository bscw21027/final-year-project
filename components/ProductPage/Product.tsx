'use client';

import React from 'react';
import Image from 'next/image';
import ImageGallery from '@/components/ProductPage/ui/ImageGallery';
import ColorSelector from '@/components/ProductPage/ui/ColorSelector';
import SizeSelector from '@/components/ProductPage/ui/SizeSelector';
import AddToCartButton from '@/components/ProductPage/ui/AddToCartButton';
import HeartButton from '@/components/ProductPage/ui/HeartButton';
import Ratings from '@/components/ProductPage/ui/Ratings';;
import { useProductStore } from '@/store/productStore';
import { useCartStore } from '@/store/cartStore';
import { FaStar, FaFire, FaTag } from 'react-icons/fa'; // Import icons from react-icons
import ProductChatDialog from './ProductChatDialog';
import { useState } from 'react';
import { useCurrentUserId } from '@/lib/useCurrentUserId';

type ProductProps = {
  product: Product;
};

type Product = {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice: number | null;
  brand: string;
  brandImage: string | null; 
  category: {
    id: string;
    name: string;
  } | null;
  type: string;
  size: string[];
  color: string[];
  tags: string[];
  rating: number | null; 
  ratingCount: number;
  featured: boolean;
  description: string | null; 
  features: string[];
  createdAt: Date;
  updatedAt: Date;
};

export default function Product({ product }: ProductProps) {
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

  const [isChatOpen, setIsChatOpen] = useState(false);
  const userId = useCurrentUserId();
  console.log("userId: ", userId);

  const addToCart = useCartStore((state) => state.addToCart);

  React.useEffect(() => {
    setSelectedImage(product.images[0]);
  }, [product.images, setSelectedImage]);

  const handleThumbnailClick = (image: string) => {
    setSelectedImage(image);
  };

  const handleMouseEnter = (image: string) => {
    setSelectedImage(image);
  };

  const handleSizeClick = (size: string) => {
    setSelectedSize(size);
    const params = new URLSearchParams(window.location.search);
    params.set('size', size);
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const handleColorClick = (color: string) => {
    setSelectedColor(color);
    const params = new URLSearchParams(window.location.search);
    params.set('color', color);
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const handleHeartClick = () => {
    toggleHeart();
  };

  const handleAddToCartClick = () => {
    addToCart({
      id: product.id,
      name: product.name,
      mainImage: product.mainImage,
      price: product.price,
      discountPrice: product.discountPrice,
      brand: product.brand,
      size: selectedSize ?? undefined,
      color: selectedColor ?? undefined,
      quantity: 1,
    });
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
          images={product.images}
          selectedImage={selectedImage}
          onThumbnailClick={handleThumbnailClick}
          onMouseEnter={handleMouseEnter}
        />
        <div className="ps-20 w-full flex items-center justify-start">
          <div>
            <div className="flex flex-row items-start ">
              <div className="flex flex-col items-start justify-start">
                {/* Tags Section */}
                <div className="flex flex-row space-x-2 mb-2">
                  {product.featured && (
                    <div className="flex items-center space-x-1 bg-yellow-200 text-yellow-800 px-2 py-1 rounded-md">
                      <FaStar />
                      <span>Featured</span>
                    </div>
                  )}
                  {product.tags.includes('New Arrivals') && (
                    <div className="flex items-center space-x-1 bg-green-200 text-green-800 px-2 py-1 rounded-md">
                      <FaFire />
                      <span>New Arrivals</span>
                    </div>
                  )}
                  {product.discountPrice && (
                    <div className="flex items-center space-x-1 bg-red-200 text-red-800 px-2 py-1 rounded-md">
                      <FaTag />
                      <span>Sale</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-row items-start mt-4">
                  {product.brandImage && (
                    <Image className='mb-4 rounded-md' src={product.brandImage} alt="Brand Logo" width={50} height={40} />
                  )}
                  <div className='flex flex-col items-start justify-start ml-4'>
                    <div><span className='text-2xl font-semibold'>{product.name}</span></div>
                    <div><span className='font-semibold text-md'>{product.category?.name}</span></div>
                  </div>
                </div>
              </div>
            </div>
            <div className='my-2'>
              <Ratings rating={product.rating} size={6} />
            </div>
            <div className='mt-12'>
              {product.discountPrice ? (
                <div>
                  <span className='text-4xl font-semibold text-primary'><span className='text-xl'>Rs.</span>{formatPrice(product.discountPrice)}</span>
                  <span className='text-2xl font-semibold ml-4 text-gray-500'><span className='text-xl'>Rs.</span><span className='line-through'>{formatPrice(product.price)}</span></span>
                </div>
              ) : (
                <span className='text-4xl font-semibold'><span className='text-xl'>Rs.</span>{formatPrice(product.price)}</span>
              )}
            </div>
            <div className='mt-12'>
              {/* Always show ColorSelector if there are colors */}
              {product.color && product.color.length > 0 && (
                <ColorSelector
                  colors={product.color}
                  selectedColor={selectedColor}
                  onColorClick={handleColorClick}
                />
              )}
              <SizeSelector
                sizes={product.size}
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
              {/* Chat with Seller Button */}
              <div className="mt-4 flex justify-center">
                <button
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-black-500 hover:from-black-600 hover:to-primary text-white font-bold rounded-lg shadow-lg transition-all duration-200 border-2 border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 text-lg"
                  style={{
                    width: 'calc(100% + 4.5rem)',
                    height: '3.5rem'
                  }}
                  onClick={() => setIsChatOpen(true)}
                >
                  Chat with Seller
                </button>
                {/* Chat dialog at bottom right, like Facebook */}
                <div className="fixed bottom-6 right-6 z-50">
                  {isChatOpen && userId && (
                    <div className="animate-fade-in-up">
                      <ProductChatDialog open={true} onClose={() => setIsChatOpen(false)} productId={product.id} customerId={userId} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className='mt-12 mb-6'>
        <Tabs product={product} />
      </div>
      <div className='mt-8'>
        <Recommended />
      </div> */}
    </div>
  );
};
