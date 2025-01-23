import Title from "../ui/Title";
import BrandLogo from "./ui/BrandLogo";
import { Carousel, CarouselContent, CarouselItem, CarouselButton } from "@/components/ui/carousel";
import { getBrands } from '@/actions/getBrands';
import Link from 'next/link';

export default async function Brands() {
    const brands = await getBrands();

    return (
        <div className="mb-8">
            <div className="my-4"><Title title={'Shop by Brands'} /></div>
            <Carousel className="relative">
                <CarouselContent className="flex">
                    {brands.map((brand, index) => (
                        <CarouselItem key={index} className="flex-[0_0_20%]">
                            <Link href={`/brand/${encodeURIComponent(brand.name.toLowerCase().replace(/\s+/g, '-'))}`} passHref>
                                    <BrandLogo image={brand.profilePicUrl} />
                            </Link>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <div className="flex justify-end items-center mt-4 space-x-2">
                    <CarouselButton direction="prev" />
                    <CarouselButton direction="next" />
                </div>
            </Carousel>
        </div>
    );
}