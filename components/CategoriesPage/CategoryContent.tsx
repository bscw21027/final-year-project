'use client';

import Specifications from '@/components/CategoriesPage/ui/Specifications';
import { usePathname } from 'next/navigation';

const CategoryContent = () => {
    const pathname = usePathname();
    const category = pathname.split('/').pop();

    return (
        <Specifications category={category as string} />
    );
};

export default CategoryContent;