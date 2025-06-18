"use client";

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
import { Product } from '@/types/Product';

type ProductListProps = {
  category: string;
  products: Product[];
  sortBy: string;
};

const ProductList: React.FC<ProductListProps> = ({ category, products, sortBy }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const productsPerPage = 12;

  useEffect(() => {
    const queryPage = parseInt(searchParams?.get('page') || '1');
    setCurrentPage(queryPage);
  }, [searchParams]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const sortProducts = (products: Product[]) => {
    switch (sortBy) {
      case 'price-asc':
        return [...products].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...products].sort((a, b) => b.price - a.price);
      case 'name-asc':
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return [...products].sort((a, b) => b.name.localeCompare(a.name));
      default:
        return products;
    }
  };

  const sortedProducts = sortProducts(products);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    const params = new URLSearchParams((searchParams ? searchParams.toString() : ""));
    params.set('page', pageNumber.toString());
    window.history.pushState({}, '', `${pathname}?${params.toString()}`);
  };

  const formatProductName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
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
          {Array.from({ length: Math.ceil(products.length / productsPerPage) }, (_, i) => (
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
            onClick={() => currentPage < Math.ceil(products.length / productsPerPage) && paginate(currentPage + 1)}
            isActive={currentPage < Math.ceil(products.length / productsPerPage)}
          />
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default ProductList;