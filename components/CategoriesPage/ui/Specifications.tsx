import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider'; 
import { Checkbox } from '@/components/ui/checkbox'; 
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import SelectedFilters from './SelectedFilters';
import ProductList from './ProductList';
import SortBy from './SortBy';
import { Product } from '@/types/Product';


type Specification = {
    title: string;
    options?: string[];
    isSlider?: boolean;
};

type SpecificationsProps = {
    category: string;
    products: Product[];
};

const specificationsData: { [key: string]: Specification[] } = {
    clothes: [
        { title: 'Category', options: ['Men', 'Women', 'Kids'] },
        { title: 'Type', options: ['Tops', 'Shirts', 'Jeans', 'Jackets', 'Dresses', 'Skirts', 'Shorts', 'Sweaters'] },
        { title: 'Size', options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
        { title: 'Color', options: ['Red', 'Blue', 'Green', 'Black', 'White', 'Yellow', 'Purple'] },
        { title: 'Fabric', options: ['Cotton', 'Polyester', 'Linen', 'Silk', 'Denim'] },
        { title: 'Price', isSlider: true },
    ],
    shoes: [
        { title: 'Size', options: ['6', '7', '8', '9', '10', '11', '12', '13'] },
        { title: 'Color', options: ['Black', 'White', 'Brown', 'Gray', 'Navy', 'Red', 'Green'] },
        { title: 'Type', options: ['Sneakers', 'Boots', 'Sandals', 'Loafers', 'Formal', 'Running Shoes'] },
        { title: 'Material', options: ['Leather', 'Suede', 'Canvas', 'Synthetic', 'Rubber'] },
        { title: 'Price', isSlider: true },
    ],
    sports: [
        { title: 'Type', options: ['Indoor', 'Outdoor', 'Gym', 'Running', 'Cycling', 'Swimming'] },
        { title: 'Brand', options: ['Nike', 'Adidas', 'Puma', 'Under Armour', 'Reebok', 'Asics', 'New Balance'] },
        { title: 'Equipment', options: ['Tennis Racket', 'Football', 'Basketball', 'Yoga Mat', 'Resistance Bands'] },
        { title: 'Price', isSlider: true },
    ],
    electronics: [
        { title: 'Brand', options: ['Samsung', 'Apple', 'Sony', 'Dell', 'HP', 'Lenovo', 'Asus'] },
        { title: 'Type', options: ['Mobile', 'Laptop', 'Tablet', 'Smartwatch', 'Camera', 'Monitor', 'Headphones'] },
        { title: 'Storage Capacity', options: ['64GB', '128GB', '256GB', '512GB', '1TB', '2TB'] },
        { title: 'Screen Size', options: ['13"', '14"', '15"', '17"', '21"', '24"', '27"', '32"'] },
        { title: 'Price', isSlider: true },
    ],
    furniture: [
        { title: 'Material', options: ['Wood', 'Metal', 'Plastic', 'Glass', 'Leather', 'Fabric'] },
        { title: 'Type', options: ['Chair', 'Table', 'Sofa', 'Desk', 'Bed', 'Wardrobe', 'Shelf', 'Cabinet'] },
        { title: 'Style', options: ['Modern', 'Classic', 'Vintage', 'Rustic', 'Minimalist', 'Industrial'] },
        { title: 'Price', isSlider: true },
    ],
    beauty: [
        { title: 'Brand', options: ['Loreal', 'Maybelline', 'MAC', 'Clinique', 'Estee Lauder', 'Fenty Beauty'] },
        { title: 'Type', options: ['Skincare', 'Makeup', 'Haircare', 'Fragrance', 'Nail Care', 'Body Care'] },
        { title: 'Skin Type', options: ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'] },
        { title: 'Price', isSlider: true },
    ],
};

const mergeAllSpecifications = () => {
    const merged: { [title: string]: Specification } = {};
    Object.values(specificationsData).forEach(specArr => {
        specArr.forEach(spec => {
            if (spec.isSlider) {
                merged[spec.title] = { ...spec, isSlider: true };
            } else if (spec.options) {
                if (!merged[spec.title]) {
                    merged[spec.title] = { ...spec, options: [...spec.options] };
                } else {
                    merged[spec.title].options = Array.from(new Set([...(merged[spec.title].options || []), ...spec.options]))
                }
            }
        });
    });
    return Object.values(merged);
};

const Specifications: React.FC<SpecificationsProps> = ({ category, products }) => {
    const specifications = category === 'all'
        ? mergeAllSpecifications()
        : specificationsData[category] || [];
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string[] }>({});
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
    const [sortBy, setSortBy] = useState<string>('default');

    const toggleDropdown = (title: string) => {
        setOpenDropdown(openDropdown === title ? null : title);
    };

    const handleCheckboxChange = (title: string, option: string) => {
        setSelectedOptions(prev => {
            const options = prev[title] || [];
            if (options.includes(option)) {
                return { ...prev, [title]: options.filter(opt => opt !== option) };
            } else {
                return { ...prev, [title]: [...options, option] };
            }
        });
    };

    const handleRemoveFilter = (title: string, option: string) => {
        setSelectedOptions(prev => {
            const options = prev[title] || [];
            return { ...prev, [title]: options.filter(opt => opt !== option) };
        });
    };

    const handleRemovePriceFilter = () => {
        setPriceRange([0, 10000]);
    };

    const handleSortChange = (sortOption: string) => {
        setSortBy(sortOption);
    };

    const hasSelectedFilters = Object.keys(selectedOptions).some(key => selectedOptions[key].length > 0);
    const hasPriceFilter = priceRange[0] !== 0 || priceRange[1] !== 10000;

    return (
        <div className="flex flex-row space-x-6">
            <div className="min-w-52 h-full p-4 border rounded-md mt-4">
                {specifications.map((spec, index) => (
                    <div key={index} className="mb-4">
                        <div
                            className="flex justify-between items-center text-md text-primary cursor-pointer"
                            onClick={() => toggleDropdown(spec.title)}
                        >
                            <span className='text-md'>{spec.title}</span>
                            {openDropdown === spec.title ? <ChevronUp className='w-4 h-4 text-primary font-light'/> : <ChevronDown className='w-4 h-4 text-primary font-light' />}
                        </div>
                        <div
                            className={cn(
                                'transition-max-height duration-1000 ease-in-out overflow-hidden ',
                                openDropdown === spec.title ? 'max-h-screen' : 'max-h-0'
                            )}
                        >
                            <div className="mt-2">
                                {spec.isSlider ? (
                                    <div className="flex flex-col items-center text-sm">
                                        <Slider
                                            value={priceRange}
                                            onValueChange={(value) => setPriceRange(value as [number, number])}
                                            min={0}
                                            max={1000}
                                            step={10}
                                            className="w-full"
                                        />
                                        <div className="flex justify-between w-full mt-2 text-gray-600">
                                            <div><span className='text-gray-400'>Rs.</span><span>{priceRange[0]}</span></div>
                                            <div><span className='text-gray-400'>Rs.</span><span>{priceRange[1]}</span></div>
                                        </div>
                                    </div>
                                ) : (
                                    <ul className="list-none text-gray-600 mt-2 text-sm ms-4">
                                        {spec.options?.map((option, idx) => (
                                            <li key={idx} className="flex items-center mb-2">
                                                <Checkbox
                                                    id={`${spec.title}-${option}`}
                                                    className="mr-2"
                                                    checked={selectedOptions[spec.title]?.includes(option) || false}
                                                    onCheckedChange={() => handleCheckboxChange(spec.title, option)}
                                                />
                                                <label htmlFor={`${spec.title}-${option}`} className="cursor-pointer">
                                                    {option}
                                                </label>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="w-full">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex-grow">
                        {(hasSelectedFilters || hasPriceFilter) ? (
                            <SelectedFilters
                                selectedOptions={selectedOptions}
                                priceRange={priceRange}
                                onRemoveFilter={handleRemoveFilter}
                                onRemovePriceFilter={handleRemovePriceFilter}
                            />
                        ) : (
                            <span className="text-lg font-semibold text-primary">
                                {/* Explore all the products */}
                            </span>
                        )}
                    </div>
                    <SortBy onSortChange={handleSortChange} />
                </div>
                <div className="flex flex-col space-y-4">
                    <ProductList category={category} sortBy={sortBy} products={products} />
                </div>
            </div>
        </div>
    );
};

export default Specifications;