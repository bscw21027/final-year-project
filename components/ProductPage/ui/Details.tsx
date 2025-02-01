import React from 'react';
import Image from 'next/image';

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

type DetailsProps = {
  product: Product;
  showMore: boolean;
};

const Details: React.FC<DetailsProps> = ({ product, showMore }) => {
  return (
    <div className="space-y-6 mt-5 mb-8">
      <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
      <p className="text-lg text-gray-700">{product.description}</p>
      <h2 className="text-2xl font-semibold text-gray-800">Features</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        {product.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      {showMore && (
        <>
          <h2 className="text-2xl font-semibold text-gray-800">Specifications</h2>
          <table className="table-auto w-full text-left border-collapse border border-gray-500">
            <tbody>
              <tr className="bg-gray-100 border-b border-gray-500">
                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Brand</th>
                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">{product.brand}</td>
              </tr>
              <tr className="bg-white border-b border-gray-500">
                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Type</th>
                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">{product.type}</td>
              </tr>
              <tr className="bg-gray-100 border-b border-gray-500">
                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Color</th>
                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">{product.color.join(', ')}</td>
              </tr>
              <tr className="bg-white border-b border-gray-500">
                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Sizes</th>
                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">{product.size.join(', ')}</td>
              </tr>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Price</th>
                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">Rs. {product.price}</td>
              </tr>
              {
                product.discountPrice && (
                    <tr className="bg-white border-t border-gray-500">
                        <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Discounted Price</th>
                        <td className="px-4 py-2 text-gray-700 border-r border-gray-500">Rs. {product.discountPrice}</td>
                    </tr>
                    )   
              }
            </tbody>
          </table>
          <h2 className="text-2xl font-semibold text-gray-800">Gallery</h2>
          <div className="flex flex-row space-x-4 overflow-auto whitespace-nowrap no-scrollbar">
            {product.images.map((image, index) => (
              <Image key={index} src={image} alt={`${product.name} - Image ${index + 1}`} width={500} height={500} className="rounded-md" />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Details;