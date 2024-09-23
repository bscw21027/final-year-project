import Title from "../ui/Title";
import BrandLogo from "./ui/BrandLogo";
import { Carousel, CarouselContent, CarouselItem, CarouselButton } from "@/components/ui/carousel"; // Assuming the carousel component is in the ui folder

export default function Brands() {
    const brandImages = [
        '/brands/adidas.png',
        '/brands/nike.png',
        // '/brands/apple.png',
        '/brands/samsung.png',
        '/brands/loreal.png',
        '/brands/ikea.png',
        '/brands/zara.png',
        '/brands/puma.png',
    ];

    return (
        <div className="mb-8">
            <div className="my-4"><Title title={'Shop by Brands'} /></div>
            <Carousel className="relative">
                <CarouselContent className="flex">
                    {brandImages.map((image, index) => (
                        <CarouselItem key={index} className="flex-[0_0_20%]">
                            <BrandLogo image={image} />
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