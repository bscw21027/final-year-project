import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

type CategoryCardProps = {
    title: string;
    items: string;
    imageSrc: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    colSpan?: number;
    className?: string;
    url: string;
};

const CategoryCard: React.FC<CategoryCardProps> = ({ title, items, imageSrc, imageAlt, imageWidth, imageHeight, colSpan = 1, className, url }) => {
    return (
        <Link href={url} className={`bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer ps-5 pt-4 rounded-xl ${colSpan === 2 ? 'col-span-2 grid grid-cols-3' : ''}`}>
            <div className={`flex flex-col leading-tight ${colSpan === 2 ? 'col-span-1' : ''}`}>
                <div><span className="font-semibold text-lg">{title}</span></div>
                <div><span className="text-zinc-500 text-md">{items}</span></div>
            </div>
            <div className={`flex w-full ${colSpan === 2 ? 'col-span-2 pt-6' : 'pt-4'} ${className}`}>
                <Image src={imageSrc} alt={imageAlt} width={imageWidth} height={imageHeight} />
            </div>
        </Link>
    );
};

export default CategoryCard;