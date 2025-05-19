import { auth } from '@clerk/nextjs/server';
import { getProductsByBrand } from '@/actions/getProductsByBrand';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import BrandProducts from '@/components/BrandPage/BrandProducts';
import { redirect } from 'next/navigation';
import { getUserById } from '@/lib/users';
import type { BrandProduct } from '@/types/BrandProduct';
import Image from 'next/image';

const initialProduct = {
  name: '',
  category: '',
  brand: '',
  type: '',
  size: [] as string[],
  color: [] as string[],
  price: '',
  discountPrice: '',
  images: [] as string[],
  tags: [] as string[],
  description: '',
  features: [] as string[],
};

export default async function SellerDashboardClient() {
  // Get user from Clerk
  const authData = await auth();
  const userId = authData?.userId;
  if (!userId) redirect('/sign-in');
  const { user } = await getUserById({ clerkUserId: userId });
  if (!user) redirect('/sign-in');

  // Get brand info from user model
  const brandProfilePicUrl = user.brandProfilePicUrl || '/images/brand-placeholder.png';
  const brandName = user.brandName || 'Your Brand';

  // Get products for this brand
  const products: BrandProduct[] = await getProductsByBrand(brandName);

  return (
    <main className="flex-1 py-8">
    <section className="mb-8 rounded-xl overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 text-white shadow-md relative border border-blue-900">
      <div className="absolute inset-0 opacity-5 bg-[url('/images/dashboard-bg.svg')] bg-cover bg-center pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 px-8 py-6">
        <div className="flex-shrink-0">
          <Image
            src={brandProfilePicUrl}
            alt="Brand Logo"
            width={80}
            height={80}
            className="w-20 h-20 object-cover rounded-full border-2 border-white/70 shadow bg-white/70"
            priority
          />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold mb-1 tracking-tight flex items-center gap-2">
            {user.firstName ? (
              <>
                Welcome, <span className="text-blue-100">{user.firstName}</span>
              </>
            ) : (
              'Welcome'
            )}
            <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
          </h1>
          <p className="text-base text-blue-100/80 mb-1">
            Manage your <span className="font-semibold text-yellow-50">{brandName}</span> store dashboard.
          </p>
        </div>
      </div>
    </section>
      {/* Linear cards row aligned to extreme left */}
      <div className="flex gap-4 mb-8 w-full max-w-2xl">
        {/* Products Card */}
        <Card className="flex-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg rounded-2xl transition-all hover:shadow-xl min-w-[180px] max-w-[280px]">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-gray-900 dark:text-gray-100 text-sm font-semibold">Products</CardTitle>
            <button
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow transition"
              type="button"
            >
              {/* Plus icon from react-icons */}
              <span className="text-base">
            <svg className="hidden" /> {/* fallback for SSR */}
            {require('react').createElement(require('react-icons/md').MdAdd)}
              </span>
              Add
            </button>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">{products.length}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Total Products</div>
          </CardContent>
        </Card>
        {/* Brand Card */}
        <Card className="flex-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg rounded-2xl transition-all hover:shadow-xl min-w-[180px] max-w-[280px]">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-gray-900 dark:text-gray-100 text-sm font-semibold">Brand</CardTitle>
            <button
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 text-xs font-semibold shadow transition"
              type="button"
            >
              {/* Edit icon from react-icons */}
              <span className="text-base">
            <svg className="hidden" /> {/* fallback for SSR */}
            {require('react').createElement(require('react-icons/md').MdEdit)}
              </span>
              Edit
            </button>
          </CardHeader>
          <CardContent>
            <div className="text-base font-semibold text-gray-900 dark:text-gray-100 truncate">{brandName}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Your Brand</div>
          </CardContent>
        </Card>
          </div>
      {/* Products section below cards */}
      <div className="w-full">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Products</h2>
          {products.length > 0 && (
            <button
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow transition"
              type="button"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Add Product
            </button>
          )}
        </div>
        <div className="mt-8">
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 rounded-xl shadow-inner border border-dashed border-blue-300 dark:border-blue-900">
              <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-blue-400 dark:text-blue-500 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16m8-8H4" />
              </svg>
              <div className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2">No products found</div>
              <div className="text-base text-gray-500 dark:text-gray-400 mb-4">Start by adding your first product to your brand!</div>
              <button
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow transition"
                type="button"
              >
                Add Product
              </button>
            </div>
          ) : (
            <BrandProducts products={products} />
          )}
        </div>
      </div>
    </main>
  );
}
