import React from 'react';
import Image from 'next/image';

type BrandCoverPhotoProps = {
  coverPhotoUrl: string;
};

const BrandCoverPhoto: React.FC<BrandCoverPhotoProps> = ({ coverPhotoUrl }) => {
  return (
    <div className="relative w-full h-80 overflow-hidden shadow-lg rounded-lg mb-16">
      <Image
        src={coverPhotoUrl}
        alt="Brand Cover Photo"
        layout="fill"
        className='object-cover'
      />
    </div>
  );
};

export default BrandCoverPhoto;