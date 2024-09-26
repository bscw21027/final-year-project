import AutoMovingCarousel from "./ui/AutoMovingCarousel";
import HeroImage from "./ui/HeroImage";

export default function Hero () {
    return (
        <div className="grid grid-cols-10 space-x-4 mb-14">
            <div className="col-span-6">
                <AutoMovingCarousel />
            </div>
            <div className="col-span-4">
                <HeroImage />    
            </div>
        </div>
    );
}