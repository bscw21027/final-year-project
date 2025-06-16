import { getBrands } from '@/actions/getBrands';
import { prisma } from '@/lib/prisma';
import AdminDataTable from '@/components/admin/AdminDataTable';
import { getCancellationRequests } from '@/actions/getCancellationRequests';

export default async function AdminDataTableServer() {
  const brands = await getBrands();
  // Fetch products with category relation
  const productsRaw = await prisma.product.findMany({
    include: { category: true },
  });
  // Map to match Product type expected by AdminDataTable
  const products = productsRaw.map((p) => ({
    id: p.id,
    name: p.name,
    mainImage: p.images && p.images.length > 0 ? p.images[0] : '/logo.png',
    images: p.images,
    price: p.price,
    discountPrice: p.discountPrice ?? null,
    brand: p.brand,
    category: p.category ? p.category.name : '-',
  }));
  const cancellationRequests = await getCancellationRequests();
  return <AdminDataTable brands={brands} products={products} cancellationRequests={cancellationRequests} />;
}
