import React, { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import ProductCard from './ProductCard';
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
} from '@/components/ui/pagination';

type Product = {
    id: number;
    name: string;
    image: string;
    price: string;
    discountedPrice?: string;
    company: string;
    category: string;
};

const generateProducts = (category: string, baseProducts: Omit<Product, 'id'>[]): Product[] => {
    const products: Product[] = [];
    for (let i = 0; i < 20; i++) {
        const baseProduct = baseProducts[i % baseProducts.length];
        products.push({ ...baseProduct, id: i + 1 });
    }
    return products;
};

const products: { [key: string]: Product[] } = {
    clothes: generateProducts('clothes', [
        { image: '/categories/clothes/a.png', price: '$50.00', name: 'Viscose Knit Polo Shirt', company: 'Zara', category: 'clothes' },
        { image: '/categories/clothes/b.png', price: '$60.00', name: 'Pique Polo Shirt', company: 'H&M', category: 'clothes' },
        { image: '/categories/clothes/c.png', price: '$70.00', discountedPrice: '$65.00', name: 'Knit Biker Polo', company: 'Mango', category: 'clothes' },
        { image: '/categories/clothes/d.png', price: '$80.00', name: 'Cashmere Sweater', company: 'Uniqlo', category: 'clothes' },
    ]),
    shoes: generateProducts('shoes', [
        { image: '/categories/shoes/a.png', price: '$100.00', name: 'Air Jordan 3 Retro', company: 'Nike', category: 'shoes' },
        { image: '/categories/shoes/b.png', price: '$110.00', discountedPrice: '$105.00', name: 'Jordan Brooklyn Fleece', company: 'Adidas', category: 'shoes' },
        { image: '/categories/shoes/c.png', price: '$120.00', name: 'Air Jordan 1 Low', company: 'Nike', category: 'shoes' },
        { image: '/categories/shoes/d.png', price: '$130.00', discountedPrice: '$125.00', name: 'Jumpman MVP', company: 'Adidas', category: 'shoes' },
    ]),
    electronics: generateProducts('electronics', [
        { image: '/images/electronics1.jpg', price: '$200.00', name: 'Laptop', company: 'Brand K', category: 'electronics' },
        { image: '/images/electronics2.jpg', price: '$300.00', discountedPrice: '$290.00', name: 'Smartphone', company: 'Brand L', category: 'electronics' },
        { image: '/images/electronics3.jpg', price: '$400.00', name: 'Tablet', company: 'Brand M', category: 'electronics' },
        { image: '/images/electronics4.jpg', price: '$500.00', discountedPrice: '$480.00', name: 'Camera', company: 'Brand N', category: 'electronics' },
    ]),
    sports: generateProducts('sports', [
        { image: '/images/sports1.jpg', price: '$50.00', name: 'Football', company: 'Brand P', category: 'sports' },
        { image: '/images/sports2.jpg', price: '$60.00', discountedPrice: '$55.00', name: 'Basketball', company: 'Brand Q', category: 'sports' },
        { image: '/images/sports3.jpg', price: '$70.00', name: 'Tennis Racket', company: 'Brand R', category: 'sports' },
        { image: '/images/sports4.jpg', price: '$80.00', discountedPrice: '$75.00', name: 'Golf Clubs', company: 'Brand S', category: 'sports' },
    ]),
    beauty: generateProducts('beauty', [
        { image: '/images/beauty1.jpg', price: '$20.00', name: 'Lipstick', company: 'Brand U', category: 'beauty' },
        { image: '/images/beauty2.jpg', price: '$30.00', discountedPrice: '$28.00', name: 'Foundation', company: 'Brand V', category: 'beauty' },
        { image: '/images/beauty3.jpg', price: '$40.00', name: 'Mascara', company: 'Brand W', category: 'beauty' },
        { image: '/images/beauty4.jpg', price: '$50.00', discountedPrice: '$45.00', name: 'Eyeliner', company: 'Brand X', category: 'beauty' },
    ]),
    furniture: generateProducts('furniture', [
        { image: '/images/furniture1.jpg', price: '$150.00', name: 'Sofa', company: 'Brand Z', category: 'furniture' },
        { image: '/images/furniture2.jpg', price: '$250.00', discountedPrice: '$240.00', name: 'Chair', company: 'Brand AA', category: 'furniture' },
        { image: '/images/furniture3.jpg', price: '$350.00', name: 'Table', company: 'Brand BB', category: 'furniture' },
        { image: '/images/furniture4.jpg', price: '$450.00', discountedPrice: '$430.00', name: 'Bed', company: 'Brand CC', category: 'furniture' },
    ]),
};

type ProductListProps = {
    category: string;
    sortBy: string;
};

const ProductList: React.FC<ProductListProps> = ({ category, sortBy }) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const filteredProducts = products[category] || [];
    const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});
    const [currentPage, setCurrentPage] = useState<number>(1);
    const productsPerPage = 9;

    useEffect(() => {
        const queryPage = parseInt(searchParams.get('page') || '1');
        setCurrentPage(queryPage);
    }, [searchParams]);

    const toggleFavorite = (id: number) => {
        setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const sortProducts = (products: Product[]) => {
        switch (sortBy) {
            case 'price-asc':
                return [...products].sort((a, b) => parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', '')));
            case 'price-desc':
                return [...products].sort((a, b) => parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', '')));
            case 'name-asc':
                return [...products].sort((a, b) => a.name.localeCompare(b.name));
            case 'name-desc':
                return [...products].sort((a, b) => b.name.localeCompare(a.name));
            default:
                return products;
        }
    };

    const sortedProducts = sortProducts(filteredProducts);

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const paginate = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', pageNumber.toString());
        window.history.pushState({}, '', `${pathname}?${params.toString()}`);
    };

    const formatProductName = (name: string) => {
        return name.toLowerCase().replace(/\s+/g, '-');
    };

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {currentProducts.map(product => (
                    <Link key={product.id} href={`/${product.category}/${formatProductName(product.name)}`}>
                        <ProductCard
                            product={product}
                            isFavorite={!!favorites[product.id]}
                            toggleFavorite={() => toggleFavorite(product.id)}
                        />
                    </Link>
                ))}
            </div>
            <Pagination className="mt-10">
                <PaginationContent>
                    <PaginationPrevious
                        onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                        isActive={currentPage > 1}
                    />
                    {Array.from({ length: Math.ceil(filteredProducts.length / productsPerPage) }, (_, i) => (
                        <PaginationItem key={i}>
                            <PaginationLink
                                isActive={currentPage === i + 1}
                                onClick={() => paginate(i + 1)}
                            >
                                {i + 1}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    <PaginationNext
                        onClick={() => currentPage < Math.ceil(filteredProducts.length / productsPerPage) && paginate(currentPage + 1)}
                        isActive={currentPage < Math.ceil(filteredProducts.length / productsPerPage)}
                    />
                </PaginationContent>
            </Pagination>
        </div>
    );
};

export default ProductList;