'use client';

import Header from '../ui/Title';
import Tabs from './ui/Tabs';
import ProductGrid from './ui/ProductGrid';
import Footer from './ui/Footer';
import { usePopularStore } from '@/store/popularStore';
import { useFavoritesStore } from '@/store/favorites';

export default function Popular() {
    const tabs = ['Clothes', 'Shoes', 'Electronics', 'Sports', 'Beauty', 'Furniture'];

    const { activeTab, setActiveTab } = usePopularStore();
    const { favorites, toggleFavorite } = useFavoritesStore();

    type Product = {
        image: string;
        price: string;
        discountedPrice?: string;
        name: string;
        company: string;
        category: string;
    };

    type ProductMap = {
        [key: string]: Product[];
    };

    const products: ProductMap = {
        'Clothes': [
            { image: '/categories/clothes/a.png', price: '$50.00', name: 'Viscose Knit Polo Shirt', company: 'Zara', category: 'clothes' },
            { image: '/categories/clothes/b.png', price: '$60.00', name: 'Pique Polo Shirt', company: 'H&M', category: 'clothes' },
            { image: '/categories/clothes/c.png', price: '$70.00', discountedPrice: '$65.00', name: 'Knit Biker Polo', company: 'Mango', category: 'clothes' },
            { image: '/categories/clothes/d.png', price: '$80.00', name: 'Cashmere Sweater', company: 'Uniqlo', category: 'clothes' },
        ],
        'Shoes': [
            { image: '/categories/shoes/a.png', price: '$100.00', name: 'Air Jordan 3 Retro', company: 'Nike', category: 'shoes' },
            { image: '/categories/shoes/b.png', price: '$110.00', discountedPrice: '$105.00', name: 'Jordan Brooklyn Fleece', company: 'Adidas', category: 'shoes' },
            { image: '/categories/shoes/c.png', price: '$120.00', name: 'Air Jordan 1 Low', company: 'Nike', category: 'shoes' },
            { image: '/categories/shoes/d.png', price: '$130.00', discountedPrice: '$125.00', name: 'Jumpman MVP', company: 'Adidas', category: 'shoes' },
        ],
        'Electronics': [
            { image: '/images/electronics1.jpg', price: '$200.00', name: 'Laptop', company: 'Brand K', category: 'electronics' },
            { image: '/images/electronics2.jpg', price: '$300.00', discountedPrice: '$290.00', name: 'Smartphone', company: 'Brand L', category: 'electronics' },
            { image: '/images/electronics3.jpg', price: '$400.00', name: 'Tablet', company: 'Brand M', category: 'electronics' },
            { image: '/images/electronics4.jpg', price: '$500.00', discountedPrice: '$480.00', name: 'Camera', company: 'Brand N', category: 'electronics' },
        ],
        'Sports': [
            { image: '/images/sports1.jpg', price: '$50.00', name: 'Football', company: 'Brand P', category: 'sports' },
            { image: '/images/sports2.jpg', price: '$60.00', discountedPrice: '$55.00', name: 'Basketball', company: 'Brand Q', category: 'sports' },
            { image: '/images/sports3.jpg', price: '$70.00', name: 'Tennis Racket', company: 'Brand R', category: 'sports' },
            { image: '/images/sports4.jpg', price: '$80.00', discountedPrice: '$75.00', name: 'Golf Clubs', company: 'Brand S', category: 'sports' },
        ],
        'Beauty': [
            { image: '/images/beauty1.jpg', price: '$20.00', name: 'Lipstick', company: 'Brand U', category: 'beauty' },
            { image: '/images/beauty2.jpg', price: '$30.00', discountedPrice: '$28.00', name: 'Foundation', company: 'Brand V', category: 'beauty' },
            { image: '/images/beauty3.jpg', price: '$40.00', name: 'Mascara', company: 'Brand W', category: 'beauty' },
            { image: '/images/beauty4.jpg', price: '$50.00', discountedPrice: '$45.00', name: 'Eyeliner', company: 'Brand X', category: 'beauty' },
        ],
        'Furniture': [
            { image: '/images/furniture1.jpg', price: '$150.00', name: 'Sofa', company: 'Brand Z', category: 'furniture' },
            { image: '/images/furniture2.jpg', price: '$250.00', discountedPrice: '$240.00', name: 'Chair', company: 'Brand AA', category: 'furniture' },
            { image: '/images/furniture3.jpg', price: '$350.00', name: 'Table', company: 'Brand BB', category: 'furniture' },
            { image: '/images/furniture4.jpg', price: '$450.00', discountedPrice: '$430.00', name: 'Bed', company: 'Brand CC', category: 'furniture' },
        ],
    };


    return (
        <div className="my-14">
            <div className='flex flex-row justify-between items-center my-4'>
                <Header title={'Popular Products'} />
                <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>
            <ProductGrid products={products[activeTab]} favorites={favorites} toggleFavorite={toggleFavorite} activeTab={activeTab} />
            <Footer />
        </div>
    );
}