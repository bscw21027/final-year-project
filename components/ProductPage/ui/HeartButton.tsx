import React from 'react';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';

interface HeartButtonProps {
    isHeartRed: boolean;
    onClick: () => void;
}

const HeartButton: React.FC<HeartButtonProps> = ({ isHeartRed, onClick }) => {
    return (
        <button
            className="w-16 h-14 bg-gray-300 rounded-md flex items-center justify-center hover:bg-gray-400 active:bg-gray-500 "
            onClick={onClick}
        >
            {isHeartRed ? (
                <AiFillHeart className="h-8 w-8 text-red-500" />
            ) : (
                <AiOutlineHeart className="h-8 w-8 text-gray-500" />
            )}
        </button>
    );
};

export default HeartButton;