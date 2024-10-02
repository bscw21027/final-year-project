import React, { useState } from 'react';
import Image from 'next/image';

const Details: React.FC = () => {
    const [showMore, setShowMore] = useState(false);

    return (
        <div className="space-y-6 mt-5 mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Air Jordan 3 Retro &quot;Cement Grey&quot;</h1>
            <p className="text-lg text-gray-700">
                The Air Jordan 3 Retro &quot;Cement Grey&quot; is a classic sneaker that combines style and comfort. This iconic shoe features a timeless design with premium materials, making it a must-have for sneaker enthusiasts and casual wearers alike.
            </p>
            <h2 className="text-2xl font-semibold text-gray-800">Features</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Premium leather upper for durability and style</li>
                <li>Visible Air-Sole unit in the heel for cushioning</li>
                <li>Rubber outsole with a circular traction pattern for grip</li>
                <li>Classic &quot;Cement Grey&quot; colorway with black, white, and grey accents</li>
                <li>Iconic Jumpman logo on the tongue and heel</li>
            </ul>
            {showMore && (
                <>
                    <h2 className="text-2xl font-semibold text-gray-800">Specifications</h2>
                    <table className="table-auto w-full text-left border-collapse border border-gray-500">
                        <tbody>
                            <tr className="bg-gray-100 border-b border-gray-500">
                                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Brand</th>
                                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">Nike</td>
                            </tr>
                            <tr className="bg-white border-b border-gray-500">
                                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Model</th>
                                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">Air Jordan 3 Retro</td>
                            </tr>
                            <tr className="bg-gray-100 border-b border-gray-500">
                                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Color</th>
                                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">Cement Grey/Black/White</td>
                            </tr>
                            <tr className="bg-white border-b border-gray-500">
                                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Sizes</th>
                                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">40, 41, 42, 43, 44, 45</td>
                            </tr>
                            <tr className="bg-gray-100">
                                <th className="px-4 py-2 font-medium text-gray-800 border-r border-gray-500">Price</th>
                                <td className="px-4 py-2 text-gray-700 border-r border-gray-500">Rs. 4800</td>
                            </tr>
                        </tbody>
                    </table>
                    <h2 className="text-2xl font-semibold text-gray-800">Gallery</h2>
                    <div className="flex flex-row space-x-4 overflow-auto whitespace-nowrap no-scrollbar">
                        <Image src="/products/shoes/a.jpeg" alt="Air Jordan 3 Retro - Image 1" width={500} height={500} className="rounded-md" />
                        <Image src="/products/shoes/b.jpeg" alt="Air Jordan 3 Retro - Image 2" width={500} height={500} className="rounded-md" />
                        <Image src="/products/shoes/c.jpeg" alt="Air Jordan 3 Retro - Image 3" width={500} height={500} className="rounded-md" />
                        <Image src="/products/shoes/d.jpeg" alt="Air Jordan 3 Retro - Image 4" width={500} height={500} className="rounded-md" />
                        <Image src="/products/shoes/e.jpeg" alt="Air Jordan 3 Retro - Image 5" width={500} height={500} className="rounded-md" />
                        <Image src="/products/shoes/f.jpeg" alt="Air Jordan 3 Retro - Image 6" width={500} height={500} className="rounded-md" />
                    </div>
                </>
            )}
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

export default Details;