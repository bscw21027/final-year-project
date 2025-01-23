import BrandProfilePic from '@/components/BrandPage/ui/BrandProfilePic';
import BrandCoverPhoto from '@/components/BrandPage/ui/BrandCoverPhoto';
import BrandProducts from '@/components/BrandPage/BrandProducts';
import { getBrandByName } from '@/actions/getBrandByName';
import { getProductsByBrand } from '@/actions/getProductsByBrand';
import { BrandProduct } from '@/types/BrandProduct';

type BrandPageProps = {
  params: {
    brand: string;
  };
};

export default async function BrandPage({ params }: BrandPageProps) {
  const { brand } = params;
  const brandData = await getBrandByName(brand);
  const products: BrandProduct[] = await getProductsByBrand(brand);

  if (!brandData) {
    return <div>Brand not found</div>;
  }

  return (
    <div className="space-y-6 mt-2 mb-12">
      <div className="relative">
        <BrandCoverPhoto coverPhotoUrl={brandData.coverPhotoUrl} />
        <div className="absolute left-8 bottom-[-40px]">
          <BrandProfilePic profilePicUrl={brandData.profilePicUrl} />
        </div>
      </div>
      <BrandProducts products={products} />
    </div>
  );
}