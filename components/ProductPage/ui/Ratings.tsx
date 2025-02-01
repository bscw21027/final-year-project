import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface RatingsProps {
    rating: number | null; // Allow this field to be null
    size: number;
}

const Ratings: React.FC<RatingsProps> = ({ rating, size }) => {
    if (rating === null) {
        return <div>No rating available</div>; // Handle the null case
    }

    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    const starSizeClass = `w-${size} h-${size}`;

    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, index) => (
                <AiFillStar key={index} className={`text-yellow-500 ${starSizeClass}`} />
            ))}
            {halfStar && (
                <div className={`relative ${starSizeClass}`}>
                    <AiFillStar className={`text-yellow-500 absolute inset-0 ${starSizeClass}`} style={{ clipPath: 'inset(0 50% 0 0)' }} />
                    <AiOutlineStar className={`text-yellow-500 absolute inset-0 ${starSizeClass}`} />
                </div>
            )}
            {[...Array(emptyStars)].map((_, index) => (
                <AiOutlineStar key={index} className={`text-gray-300 ${starSizeClass}`} />
            ))}
        </div>
    );
};

export default Ratings;