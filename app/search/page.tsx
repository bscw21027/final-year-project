import CategoryContent from '@/components/CategoriesPage/CategoryContent'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/ui/Footer'
import { getProductsBySearch } from '@/actions/getProductsBySearch'
import { getAllCategories } from '@/actions/getAllCategories'


// Server Component for search page
export default async function SearchPage({
  searchParams,
}: {
  searchParams: { query: string; category: string }
}) {
  const { query, category = 'all' } = searchParams
  const products = await getProductsBySearch(query, category)

  // Map products to the extended Product type expected by CategoryContent
  const mappedProducts = products.map((product: any) => ({
    type: product.type || '',
    size: product.size || [],
    color: product.color || [],
    tags: product.tags || [],
    rating: product.rating ?? null,
    ratingCount: product.ratingCount ?? 0,
    featured: product.featured ?? false,
    createdAt: product.createdAt ? new Date(product.createdAt) : new Date(),
    updatedAt: product.updatedAt ? new Date(product.updatedAt) : new Date(),
    id: product.id,
    name: product.name,
    mainImage: product.mainImage,
    images: product.images,
    price: product.price,
    discountPrice: product.discountPrice ?? null,
    brand: product.brand,
    category: product.category,
  }))

  const categoriesList = await getAllCategories();
  let categorySlug = category;
  if (category !== 'all') {
    const found = categoriesList.find(cat => cat.id === category);
    if (found) categorySlug = found.name;
  }

  //uncapitalize categorySlug
  categorySlug = categorySlug.charAt(0).toLowerCase() + categorySlug.slice(1);

  return (
    <>
      <Navbar />
      <div className="space-y-6 mt-2 mb-12">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center mb-6">
            <h1 className="text-2xl font-bold">
              Search Results for &quot;{query}&quot;
            </h1>
            {category !== 'all' && (
              <span className="ml-2 px-3 py-1 bg-gray-100 rounded-full text-sm">
                {categorySlug}
              </span>
            )}
          </div>
          <CategoryContent category={categorySlug} products={mappedProducts} />
        </div>
      </div>
      <Footer />
    </>
  )
}