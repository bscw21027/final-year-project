'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';

const categoryImages: { [key: string]: string } = {
    shoes: '/categories/shoes/main.png',
    clothes: '/categories/clothes/main.png',
    electronics: '/images/electronics-hero.jpg',
    sports: '/images/sports-hero.jpg',
    beauty: '/images/beauty-hero.jpg',
    furniture: '/images/furniture-hero.jpg',
};

export default function CategoryHeroImage() {
    const pathname = usePathname();
    const category = pathname.split('/').pop() as string; 

    const imageUrl = categoryImages[category] || '/categories/shoes/main.jpg';

    return (
        <div className="relative w-full h-64 md:h-96">
            <Image
                src={imageUrl}
                alt={`${category} hero image`}
                layout="fill"
                objectFit="cover"
                quality={75}
                className='rounded-lg'
            />
        </div>
    );
}