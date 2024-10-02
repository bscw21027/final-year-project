import React from 'react';

interface SizeSelectorProps {
    sizes: string[];
    selectedSize: string | null;
    onSizeClick: (size: string) => void;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({ sizes, selectedSize, onSizeClick }) => {
    return (
        <div className="flex flex-col items-start mt-4">
            <span className="text-md font-semibold">Sizes</span>
            <div className="flex flex-row space-x-2 mt-2">
                {sizes.map((size, index) => (
                    <button
                        key={index}
                        onClick={() => onSizeClick(size)}
                        className={`flex items-center justify-center w-12 h-10 border border-gray-300  ${
                            selectedSize === size ? 'border-2 border-primary text-primary' : 'bg-white text-black hover:border-2 hover:border-blue-500'
                        } `}
                    >
                        <span>{size}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SizeSelector;