'use client';

import { usePathname } from 'next/navigation';
import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb";
import React from 'react';

export default function CategoriesBreadcrumbs() {
    const pathname = usePathname();
    const pathSegments = (pathname?.split('/').filter(segment => segment)) || [];

    const formatSegment = (segment: string) => {
        return segment
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const generateBreadcrumbs = (): React.ReactNode[] => {
        const breadcrumbs: React.ReactNode[] = [];
        let accumulatedPath = '';

        pathSegments.forEach((segment, index) => {
            accumulatedPath += `/${segment.toLowerCase()}`; // Ensure lowercase paths
            const isLast = index === pathSegments.length - 1;

            if (index === 2 && pathSegments.length > 3) {
                breadcrumbs.push(
                    <BreadcrumbItem key="ellipsis">
                        <BreadcrumbEllipsis />
                    </BreadcrumbItem>
                );
            } else if (index < 2 || isLast) {
                breadcrumbs.push(
                    <BreadcrumbItem key={index}>
                        {isLast ? (
                            <BreadcrumbPage className='text-base'>{formatSegment(segment)}</BreadcrumbPage>
                        ) : (
                            <BreadcrumbLink className='text-base' href={accumulatedPath}>{formatSegment(segment)}</BreadcrumbLink>
                        )}
                    </BreadcrumbItem>
                );

                if (!isLast) {
                    breadcrumbs.push(
                        <BreadcrumbSeparator key={`separator-${index}`} />
                    );
                }
            }
        });

        return breadcrumbs;
    };

    return (
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink href="/" className='text-base'>Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                {generateBreadcrumbs()}
            </BreadcrumbList>
        </Breadcrumb>
    );
}