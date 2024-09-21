import React from 'react';
import ProductCard from './ProductCard';

type Product = {
    image: string;
    price: string;
    discountedPrice?: string;
    name: string;
    company: string;
};

type ProductGridProps = {
    products: Product[];
    favorites: { [key: string]: boolean };
    toggleFavorite: (index: string) => void;
    activeTab: string;
};

const ProductGrid: React.FC<ProductGridProps> = ({ products, favorites, toggleFavorite, activeTab }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product, index) => (
                <ProductCard
                    key={index}
                    product={product}
                    isFavorite={favorites[`${activeTab}-${index}`]}
                    toggleFavorite={() => toggleFavorite(`${activeTab}-${index}`)}
                />
            ))}
        </div>
    );
};

export default ProductGrid;