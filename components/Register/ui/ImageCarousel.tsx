import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const images = [
  "/carousel/trending/a.jpg",
  "/carousel/trending/b.jpeg",
  "/carousel/trending/c.jpeg",
];

const ImageCarousel: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-96">
      <div className="absolute inset-0 overflow-hidden rounded-xl">
        {images.map((src, index) => (
          <Image
            key={index}
            src={src}
            alt={`Carousel image ${index + 1}`}
            width={400}
            height={400}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex justify-center p-4">
        {images.map((_, index) => (
          <div
            key={index}
            className={`h-2 w-2 mx-1 rounded-full ${
              index === currentImage ? "bg-primary" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;