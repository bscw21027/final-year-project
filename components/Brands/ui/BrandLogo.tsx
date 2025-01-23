import Image from "next/image";

export default function BrandLogo({ image }: { image: string }) {
    return (
        <div className="flex items-center justify-center w-full h-44 bg-[#EEEEEE] hover:bg-[#DDDDDD] hover:cursor-pointer rounded-xl">
            <div className="relative w-48 h-40">
                <Image src={image} layout="fill" className="object-contain" alt="Brand Logo" />
            </div>
        </div>
    );
}