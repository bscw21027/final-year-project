import React from 'react';

interface ColorSelectorProps {
    colors: string[];
    selectedColor: string | null;
    onColorClick: (color: string) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({ colors, selectedColor, onColorClick }) => {
    return (
        <div className="flex flex-col items-start">
            <span className="text-md font-semibold">Colors</span>
            <div className="grid grid-cols-3 gap-2 mt-2">
                {colors.map((color, index) => {
                    const colorClass = {
                        Black: 'bg-black',
                        White: 'bg-white',
                        Grey: 'bg-gray-500',
                    }[color] || 'bg-gray-500';
                    return (
                        <button
                            key={index}
                            onClick={() => onColorClick(color)}
                            className={`flex items-center rounded-full justify-center w-10 h-10 border border-gray-300 ${colorClass} ${
                                selectedColor === color ? 'ring-2 ring-primary' : ''
                            } hover:border-2 hover:border-blue-500 transition-colors duration-300`}
                        >
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default ColorSelector;