import BrandProfilePic from '@/components/BrandPage/ui/BrandProfilePic';
import BrandCoverPhoto from '@/components/BrandPage/ui/BrandCoverPhoto';

type BrandPageProps = {
  params: {
    brand: string;
  };
};

export default function BrandPage({ params }: BrandPageProps) {
  const { brand } = params;
  const profilePicUrl = '/brands/adidas.png'; 
  const coverPhotoUrl = '/categories/shoes/main.png'; 

  return (
    <div className="space-y-6 mt-2 mb-12">
      <div className="relative">
        <BrandCoverPhoto coverPhotoUrl={coverPhotoUrl} />
        <div className="absolute left-8 bottom-[-40px]">
          <BrandProfilePic profilePicUrl={profilePicUrl} />
        </div>
      </div>
    </div>
  );
}