import React from 'react';
import { ShoppingBag, Check } from 'lucide-react';

interface AddToCartButtonProps {
    isAddedToCart: boolean;
    onClick: () => void;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ isAddedToCart, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full py-4 rounded-md flex items-center justify-center space-x-2 transition-colors duration-300 ${
                isAddedToCart ? 'bg-green-500 text-white' : 'bg-primary text-secondary hover:bg-primary-dark active:ring-2 active:ring-primary-dark'
            }`}
        >
            {isAddedToCart ? <Check /> : <ShoppingBag />}
            <span>{isAddedToCart ? 'Added to Cart' : 'Add to Cart'}</span>
        </button>
    );
};

export default AddToCartButton;