import React from 'react';

interface ColorSelectorProps {
    colors: string[];
    selectedColor: string | null;
    onColorClick: (color: string) => void;
}

// Helper to map color names to CSS color values
const colorNameToHex = (color: string) => {
    const map: Record<string, string> = {
        Black: '#000',
        White: '#fff',
        Grey: '#888',
        Gray: '#888',
        Red: '#ef4444',
        Blue: '#3b82f6',
        Green: '#22c55e',
        Yellow: '#eab308',
        Orange: '#f97316',
        Purple: '#a21caf',
        Pink: '#ec4899',
        Copper: '#b87333',
        Brown: '#92400e',
        Beige: '#f5f5dc',
        Navy: '#1e293b',
        Teal: '#14b8a6',
        Cyan: '#06b6d4',
        Magenta: '#d946ef',
        // Add more as needed
    };
    // Try to use the color as a CSS color if not in map
    return map[color] || color.toLowerCase();
};

const ColorSelector: React.FC<ColorSelectorProps> = ({ colors, selectedColor, onColorClick }) => {
    return (
        <div className="flex flex-col items-start">
            <span className="text-md font-semibold">Colors</span>
            <div className="grid grid-cols-3 gap-2 mt-2">
                {colors.map((color, index) => (
                    <button
                        key={index}
                        onClick={() => onColorClick(color)}
                        className={`flex items-center rounded-full justify-center w-10 h-10 border border-gray-300 ${
                            selectedColor === color ? 'ring-2 ring-primary' : ''
                        } hover:border-2 hover:border-blue-500 transition-colors duration-300`}
                        style={{ backgroundColor: colorNameToHex(color) }}
                        aria-label={color}
                    >
                        {selectedColor === color && (
                            <span className="block w-4 h-4 rounded-full border-2 border-white bg-white/30" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ColorSelector;