'use client';

import React, { useState } from 'react';
import Details from './Details';
import ReviewsWrapper from './ReviewsWrapper'; // Import the server component

type Product = {
  id: string;
  name: string;
  category: {
    id: string;
    name: string;
  } | null;
  type: string;
  size: string[];
  color: string[];
  price: number;
  discountPrice: number | null;
  brand: string;
  images: string[];
  tags: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  rating: number | null;
  ratingCount: number;
  description: string | null;
  features: string[];
};

type TabsProps = {
  product: Product;
};

const Tabs: React.FC<TabsProps> = ({ product }) => {
  const [activeTab, setActiveTab] = useState('Details');
  const [showMore, setShowMore] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'Details':
        return <Details product={product} showMore={showMore} />;
      case 'Reviews':
        // Pass the product ID to the ReviewsWrapper component
        return <ReviewsWrapper productId={product.id} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="flex space-x-4 border-b">
        {['Details', 'Reviews'].map((tab) => (
          <button
            key={tab}
            className={`py-2 px-4 font-semibold ${
              activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-gray-500'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-4">{renderContent()}</div>
      <div className="flex justify-center mt-4">
        <button
          className="text-lg text-blue-500 font-semibold hover:underline"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? 'See Less' : 'See More'}
        </button>
      </div>
    </div>
  );
};

export default Tabs;