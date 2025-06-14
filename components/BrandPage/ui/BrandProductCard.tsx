'use client';

import React, { useState } from 'react';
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

const BrandProductCard: React.FC<BrandProductCardProps & { onDelete?: (id: string) => void }> = ({ product, isFavorite, toggleFavorite, onDelete }) => {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleCardClick = () => {
    if (product.category) {
      router.push(`/${product.category.name}/${formatProductName(product.name)}`);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    setDeleting(true);
    try {
      const res = await fetch('/api/seller/delete-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to delete product');
      }
      onDelete && onDelete(product.id);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete product');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div onClick={handleCardClick} className="hover:bg-[#F5F5F5] hover:cursor-pointer rounded-xl relative w-full h-80 p-4 flex flex-col items-center justify-between transition group bg-[#FAFAFA]">
      <div className="relative w-full h-44 flex items-center justify-center">
        <Image
          src={product.mainImage}
          alt={product.name}
          width={200}
          height={200}
          className="object-contain rounded-lg w-full h-full max-h-44 bg-white"
        />
        <div
          className="absolute top-2 right-2 rounded-full p-2 bg-[#FAFAFA] cursor-pointer z-10"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite();
          }}
        >
          <Heart
            className={` ${isFavorite ? 'text-red-500' : 'text-primary hover:text-red-700'}`}
            strokeWidth={1.5}
            fill={isFavorite ? 'red' : 'none'}
          />
        </div>
        {/* Delete Button */}
        <button
          className="absolute bottom-2 right-2 bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded-lg z-10 shadow disabled:opacity-60"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
        {product.discountPrice && (
          <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded-lg z-10">
            SALE!
          </div>
        )}
      </div>
      <div className="mt-2 w-full">
        {product.discountPrice ? (
          <div className="text-md font-semibold">
            <span className="text-primary">Rs. {product.discountPrice}</span>
            <span className="ml-2 line-through text-gray-400">Rs. {product.price}</span>
          </div>
        ) : (
          <div className="text-md font-semibold">Rs. {product.price}</div>
        )}
        <div className="text-md font-semibold line-clamp-1">{product.name}</div>
        <div className="text-sm text-gray-600 line-clamp-1">{product.brand}</div>
      </div>
    </div>
  );
};

export default BrandProductCard;