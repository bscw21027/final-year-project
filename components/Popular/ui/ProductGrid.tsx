import React from 'react';
import ProductCard from './ProductCard';
import Link from 'next/link';

type Product = {
    image: string;
    price: string;
    discountedPrice?: string;
    name: string;
    company: string;
    category: string;
};

type ProductGridProps = {
    products: Product[];
    favorites: { [key: string]: boolean };
    toggleFavorite: (index: string) => void;
    activeTab: string;
};

const formatProductName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
};

const ProductGrid: React.FC<ProductGridProps> = ({ products, favorites, toggleFavorite, activeTab }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product, index) => {
                const key = `${activeTab}-${index}`;
                return (
                    <Link key={key} href={`/${product.category}/${formatProductName(product.name)}`}>
                        <ProductCard
                            product={product}
                            isFavorite={favorites[key]}
                            toggleFavorite={() => toggleFavorite(key)}
                        />
                    </Link>
                );
            })}
        </div>
    );
};

export default ProductGrid;