export default function AutoMovingCarousel() {
  return (
    <div className="relative w-full h-[400px]">
      <div className="absolute w-full h-full bg-slate-900"></div>
      <div className="absolute w-full h-full flex justify-center items-center">
        <h1 className="text-4xl text-white font-bold">Carousel</h1>
      </div>
    </div>
  );
}