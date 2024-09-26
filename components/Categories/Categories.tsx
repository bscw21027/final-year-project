import React from 'react';
import CategoryGrid from './ui/CategoryGrid';
import Header from '../ui/Title';

const categories1 = [
    { title: 'Shoes', items: '25k Items', imageSrc: '/categories/shoes.png', imageAlt: 'Shoes', imageWidth: 420, imageHeight: 300, colSpan: 2, className: 'justify-center pb-4 pe-4', url: '/categories/shoes' },
    { title: 'Electronics', items: '15k Items', imageSrc: '/categories/laptopcut.png', imageAlt: 'Electronics', imageWidth: 160, imageHeight: 100, className: 'justify-end', url: '/categories/electronics' },
    { title: 'Sports', items: '10k Items', imageSrc: '/categories/badmintoncut.png', imageAlt: 'Sports', imageWidth: 190, imageHeight: 200, className: 'justify-end', url: '/categories/sports' },
];

const categories2 = [
    { title: 'Clothes', items: '9k Items', imageSrc: '/categories/clothes.png', imageAlt: 'Clothes', imageWidth: 240, imageHeight: 100, className: 'justify-center', url: '/categories/clothes' },
    { title: 'Beauty', items: '32k Items', imageSrc: '/categories/beauty.png', imageAlt: 'Beauty', imageWidth: 200, imageHeight: 200, className: 'justify-end pe-8 pt-8', url: '/categories/beauty' },
    { title: 'Furniture', items: '12k Items', imageSrc: '/categories/furniture.png', imageAlt: 'Furniture', imageWidth: 500, imageHeight: 500, colSpan: 2, className: 'justify-start pe-8 pb-4', url: '/categories/furniture' },
];

export default function Categories() {
    return (
        <div className="my-4">
            <div className='mb-4'><Header title={'Popular Categories'} /></div>
            <CategoryGrid categories={categories1} />
            <div className="my-4">
                <CategoryGrid categories={categories2} />
            </div>
        </div>
    );
}