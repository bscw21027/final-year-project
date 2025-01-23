'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Heart } from 'lucide-react';

type BrandProduct = {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice: number | null;
  brand: string; // Updated to string to match the MongoDB data
  category: {
    id: string;
    name: string;
  } | null; // Category can be null
  type: string;
  size: string[];
  color: string[];
  tags: string[];
  rating: number | null;
  ratingCount: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
};

type BrandProductCardProps = {
  product: BrandProduct;
  isFavorite: boolean;
  toggleFavorite: () => void;
};

const formatProductName = (name: string) => {
  return name.toLowerCase().replace(/\s+/g, '-');
};

const BrandProductCard: React.FC<BrandProductCardProps> = ({ product, isFavorite, toggleFavorite }) => {
  const router = useRouter();

  const handleCardClick = () => {
    if (product.category) {
      router.push(`/${product.category.name}/${formatProductName(product.name)}`);
    }
  };

  const borderClass = product.category && (product.category.name.toLowerCase() === 'shoes' || product.category.name.toLowerCase() === 'clothes')
    ? ''
    : 'border border-gray-300';

  const fit = product.category && (product.category.name.toLowerCase() === 'shoes' || product.category.name.toLowerCase() === 'clothes')
    ? 'object-fit'
    : 'object-contain';

  const padding = product.category && product.category.name.toLowerCase() === 'furniture'
    ? 'p-4'
    : product.category && product.category.name.toLowerCase() === 'electronics'
    ? 'p-12'
    : product.category && product.category.name.toLowerCase() === 'sports'
    ? 'p-6'
    : product.category && product.category.name.toLowerCase() === 'beauty'
    ? 'p-8'
    : '';

  return (
    <div onClick={handleCardClick} className={`cursor-pointer group`}>
      <div className="rounded-lg relative w-full h-5/6 flex items-center justify-center">
        <div className={`relative w-full h-full rounded-lg ${borderClass}`}>
          <Image
            src={product.mainImage}
            alt={product.name}
            width={300}
            height={300}
            className={`rounded-lg object-fit  ${fit} ${padding}`}
          />
          <div
            className="absolute top-4 right-4 rounded-full p-2 bg-[#FAFAFA] cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite();
            }}
          >
            <Heart
              className={`h-5 w-5 ${isFavorite ? 'text-red-500' : 'text-primary hover:text-red-700'}`}
              strokeWidth={1.5}
              fill={isFavorite ? 'red' : 'none'}
            />
          </div>
          {product.discountPrice && (
            <div className="absolute top-4 left-4 bg-primary text-white text-sm px-2 py-1 rounded-lg">
              SALE!
            </div>
          )}
        </div>
      </div>
      <div className="mt-2">
        <div className='flex flex-row justify-between items-start'>
          <div>
            <div className="text-md font-semibold group-hover:underline">{product.name}</div>
            <div className="text-md text-gray-600">{product.brand}</div>
          </div>
          <div className="text-right">
            {product.discountPrice ? (
              <div className="text-md font-semibold">
                <div><span className="text-primary"><span className="text-sm">Rs. </span> {product.discountPrice}</span></div>
                <div><span className="text-md font-normal line-through text-gray-400">{product.price}</span></div>
              </div>
            ) : (
              <div className="text-md font-semibold"><span className="text-sm">Rs. </span> {product.price}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandProductCard;