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
        <div className="flex flex-row items-start ">
            <div className="flex flex-col space-y-2 overflow-y-auto max-h-[500px] w-28 no-scrollbar">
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
                            height={100}
                            className={`rounded-md transition-transform duration-500 ease-in-out ${selectedImage === image ? 'border-2 border-blue-500' : ''}`}
                        />
                    </div>
                ))}
            </div>
            <div>
                <Image
                    className="rounded-lg transition-transform w-full h-full"
                    src={selectedImage}
                    alt="Product Image"
                    width={800}
                    height={800}
                />
            </div>
        </div>
    );
};

export default ImageGallery;