'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductList from '@/components/CategoriesPage/ui/ProductList'
import { getProductsBySearch } from '@/actions/getProductsBySearch'
import { Product } from '@/types/Product'


export default async function SearchPage({
  searchParams,
}: {
  searchParams: { query: string; category: string }
}) {
  const { query, category = 'all' } = searchParams
  const products = await getProductsBySearch(query, category)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold">
          Search Results for "{query}"
        </h1>
        {category !== 'all' && (
          <span className="ml-2 px-3 py-1 bg-gray-100 rounded-full text-sm">
            {category}
          </span>
        )}
      </div>
      
      {products.length > 0 ? (
        <ProductList 
          category={category}
          products={products}
          sortBy="relevance"
        />
      ) : (
        <p className="text-gray-500">No products found matching your search.</p>
      )}
    </div>
  )
}

// export default function SearchPage() {
//   const searchParams = useSearchParams()
//   const query = searchParams.get('query') || ''
//   const category = searchParams.get('category') || 'all'
//   const [products, setProducts] = useState<Product[]>([])
//   const [isLoading, setIsLoading] = useState(true)

//   // Fetch products when query or category changes
//   useEffect(() => {
//     const fetchProducts = async () => {
//       setIsLoading(true)
//       try {
//         const results = await getProductsBySearch(query, category)
//         setProducts(results)
//       } catch (error) {
//         console.error('Search error:', error)
//       } finally {
//         setIsLoading(false)
//       }
//     }

//     if (query) {
//       fetchProducts()
//     }
//   }, [query, category])

//   if (isLoading) {
//     return (
//       <div className="container mx-auto px-4 py-8">
//         <h1 className="text-2xl font-bold mb-6">
//           Searching for "{query}" {category !== 'all' ? `in ${category}` : ''}
//         </h1>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
//           {[...Array(6)].map((_, i) => (
//             <div key={i} className="animate-pulse">
//               <div className="bg-gray-200 rounded-lg h-80 w-full"></div>
//               <div className="mt-2">
//                 <div className="h-4 bg-gray-200 rounded w-3/4"></div>
//                 <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-6">
//         Search Results for "{query}" {category !== 'all' ? `in ${category}` : ''}
//       </h1>
      
//       {products.length > 0 ? (
//         <ProductList 
//           category={category}
//           products={products}
//           sortBy="relevance" // Default sort for search results
//         />
//       ) : (
//         <p className="text-gray-500">No products found matching your search.</p>
//       )}
//     </div>
//   )
// }