import React from 'react';
import CategoryCard from './CategoryCard';

type Category = {
    title: string;
    items: string;
    imageSrc: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    colSpan?: number;
    className?: string;
    url: string;
};

type CategoryGridProps = {
    categories: Category[];
};

const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
    return (
        <div className="grid grid-cols-4 space-x-4">
            {categories.map((category, index) => (
                <CategoryCard
                    key={index}
                    title={category.title}
                    items={category.items}
                    imageSrc={category.imageSrc}
                    imageAlt={category.imageAlt}
                    imageWidth={category.imageWidth}
                    imageHeight={category.imageHeight}
                    colSpan={category.colSpan}
                    className={category.className}
                    url={category.url}
                />
            ))}
        </div>
    );
};

export default CategoryGrid;