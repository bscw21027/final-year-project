import React from 'react';
import Image from 'next/image';

interface ImageGalleryProps {
    images: string[];
    selectedImage: string;
    onThumbnailClick: (image: string) => void;
    onMouseEnter: (image: string) => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, selectedImage, onThumbnailClick, onMouseEnter }) => {
    return (
        <div className="flex flex-col items-center space-y-4">
            <Image
                className="rounded-lg transition-transform duration- ease-in-out"
                src={selectedImage}
                alt="Product Image"
                width={600}
                height={500}
            />
            <div className="flex space-x-2 overflow-x-auto whitespace-nowrap no-scrollbar w-full">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className="cursor-pointer flex-shrink-0"
                        onClick={() => onThumbnailClick(image)}
                        onMouseEnter={() => onMouseEnter(image)}
                    >
                        <Image
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            width={100}
                            height={80}
                            className={`rounded-md transition-transform duration-500 ease-in-out ${selectedImage === image ? 'border-2 border-blue-500' : ''}`}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageGallery;