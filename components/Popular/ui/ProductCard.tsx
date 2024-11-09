import React from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';

type Product = {
    image: string;
    price: string;
    discountedPrice?: string;
    name: string;
    company: string;
    category: string;
};

type ProductCardProps = {
    product: Product;
    isFavorite: boolean;
    toggleFavorite: () => void;
};

const ProductCard: React.FC<ProductCardProps> = ({ product, isFavorite, toggleFavorite }) => {
    return (
        <div>
            <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer rounded-xl relative w-full h-72 p-4 flex items-center justify-center">
                <div className="relative w-full h-full">
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={200}
                        height={200}
                        className="object-contain rounded-lg w-full h-full"
                    />
                    <div
                        className="absolute top-0 right-0 rounded-full p-2 bg-[#FAFAFA] cursor-pointer"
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
    );
};

export default ProductCard;