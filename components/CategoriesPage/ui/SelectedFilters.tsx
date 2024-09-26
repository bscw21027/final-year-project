import React from 'react';

type SelectedFiltersProps = {
    selectedOptions: { [key: string]: string[] };
    priceRange: [number, number];
    onRemoveFilter: (title: string, option: string) => void;
    onRemovePriceFilter: () => void;
};

const SelectedFilters: React.FC<SelectedFiltersProps> = ({ selectedOptions, priceRange, onRemoveFilter, onRemovePriceFilter }) => {
    const hasSelectedFilters = Object.keys(selectedOptions).some(key => selectedOptions[key].length > 0);
    const hasPriceFilter = priceRange[0] !== 0 || priceRange[1] !== 10000;

    if (!hasSelectedFilters && !hasPriceFilter) {
        return null;
    }

    return (
        <div className="min-w-44 h-full">
            <div className="flex flex-wrap items-center gap-2">
                <span className='text-md font-semibold text-primary'>Applied Filters: </span>
                {Object.keys(selectedOptions).map((title) => (
                    selectedOptions[title].map((option, idx) => (
                        <div
                            key={`${title}-${option}-${idx}`}
                            className="flex items-center bg-[#eeeeee] text-primary rounded-full border border-primary px-3 py-1 text-sm"
                        >
                            <span className="mr-2">{option}</span>
                            <button
                                className="text-primary text-lg"
                                onClick={() => onRemoveFilter(title, option)}
                            >
                                &times;
                            </button>
                        </div>
                    ))
                ))}
                {hasPriceFilter && (
                    <div className="flex items-center bg-[#eeeeee] text-primary rounded-full border border-primary px-3 py-1 text-sm">
                        <span className="mr-2">Rs. {priceRange[0]} - Rs. {priceRange[1]}</span>
                        <button
                            className="text-primary text-lg"
                            onClick={onRemovePriceFilter}
                        >
                            &times;
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SelectedFilters;