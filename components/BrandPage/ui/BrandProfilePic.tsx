import React from 'react';
import Image from 'next/image';

type BrandProfilePicProps = {
  profilePicUrl: string;
};

const BrandProfilePic: React.FC<BrandProfilePicProps> = ({ profilePicUrl }) => {
  return (
    <div className="relative w-32 h-32 rounded-lg bg-white overflow-hidden border-2 border-primary shadow-lg">
      <Image
        src={profilePicUrl}
        alt="Brand Profile Picture"
        layout="fill"
        className='object-center object-contain p-2'
      />
    </div>
  );
};

export default BrandProfilePic;