import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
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

const formatProductName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
};

const ProductCard: React.FC<ProductCardProps> = ({ product, isFavorite, toggleFavorite }) => {
    const router = useRouter();

    const handleCardClick = () => {
        router.push(`/${product.category}/${formatProductName(product.name)}`);
    };

    return (
        <div onClick={handleCardClick} className="cursor-pointer">
            <div className="bg-[#EEEEEE] hover:bg-[#DDDDDD] rounded-lg relative w-full h-72 p-4 flex items-center justify-center">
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
                            className={`h-5 w-5 ${isFavorite ? 'text-red-500' : 'text-primary hover:text-red-700'}`}
                            strokeWidth={1.5}
                            fill={isFavorite ? 'red' : 'none'}
                        />
                    </div>
                </div>
            </div>
            <div className="mt-2">
                <div className='flex flex-row justify-between items-start'>
                    <div>
                        <div className="text-md font-semibold">{product.name}</div>
                        <div className="text-sm text-gray-600">{product.company}</div>
                    </div>
                    <div>
                        {product.discountedPrice ? (
                            <div className="text-md font-semibold">
                                <div><span className="text-primary">{product.discountedPrice}</span></div>
                                <div><span className="text-md line-through text-gray-400">{product.price}</span></div>
                            </div>
                        ) : (
                            <div className="text-md font-semibold">{product.price}</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;