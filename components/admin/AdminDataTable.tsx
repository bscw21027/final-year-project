"use client";
import { useState } from "react";
import { Brand } from '@/types/Brand';
import { Product } from '@/types/Product';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { deleteProduct } from '@/actions/deleteProduct';

interface AdminDataTableProps {
  brands: Brand[];
  products: Product[];
  cancellationRequests?: Array<{
    userId: string;
    userName: string;
    order: any;
  }>;
}

const PAGE_SIZE = 8;

export default function AdminDataTable({ brands, products, cancellationRequests = [] }: AdminDataTableProps) {
  const [view, setView] = useState<'brands' | 'products' | 'cancellations'>('brands');
  const [page, setPage] = useState(1);

  let data: any[] = [];
  if (view === 'brands') data = brands;
  else if (view === 'products') data = products;
  else if (view === 'cancellations') data = cancellationRequests;

  const pageCount = Math.ceil(data.length / PAGE_SIZE);
  const pagedData = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset page when switching view
  function handleViewChange(v: 'brands' | 'products' | 'cancellations') {
    setView(v);
    setPage(1);
  }

  // Fallback image for missing images
  const fallbackImg = '/logo.png';

  return (
    <div className="w-full mt-8">
      <div className="flex gap-2 mb-4">
        <button
          className={`px-4 py-2 rounded-lg font-semibold transition border ${view === 'brands' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          onClick={() => handleViewChange('brands')}
        >
          Brands
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-semibold transition border ${view === 'products' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          onClick={() => handleViewChange('products')}
        >
          Products
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-semibold transition border ${view === 'cancellations' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          onClick={() => handleViewChange('cancellations')}
        >
          Cancellations
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {view === 'brands' ? (
                <>
                  <th className="w-20 px-2 py-2 text-center font-semibold uppercase tracking-wider">Logo</th>
                  <th className="w-40 px-2 py-2 text-left font-semibold uppercase tracking-wider">Name</th>
                  <th className="w-24 px-2 py-2 text-center font-semibold uppercase tracking-wider">Action</th>
                </>
              ) : view === 'products' ? (
                <>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Image</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Brand</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Price</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Discount</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Category</th>
                  <th className="w-24 px-2 py-2 text-center font-semibold uppercase tracking-wider">Action</th>
                </>
              ) : (
                <>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Order #</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Products</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider">Action</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pagedData.length === 0 ? (
              <tr><td colSpan={view === 'brands' ? 3 : view === 'products' ? 7 : 6} className="text-center py-6 text-gray-400">No data found.</td></tr>
            ) : view === 'brands' ? (
              pagedData.map((item) => {
                // Type guard for Brand
                const brand = item as Brand;
                return (
                  <tr key={brand.id} className="hover:bg-gray-50 transition">
                    <td className="px-2 py-2 text-center">
                      <img
                        src={brand.profilePicUrl || fallbackImg}
                        alt={brand.name}
                        className="w-8 h-8 rounded-full object-cover border mx-auto"
                        onError={e => (e.currentTarget.src = fallbackImg)}
                      />
                    </td>
                    <td className="px-2 py-2 font-semibold truncate max-w-[120px]">{brand.name}</td>
                    <td className="px-2 py-2 text-center">
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-xs font-semibold"
                        onClick={() => alert(`Delete brand: ${brand.name}`)}
                        title="Delete brand"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : view === 'products' ? (
              pagedData.map((item) => {
                // Type guard for Product
                const product = item as Product;
                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3">
                      <img
                        src={product.images && product.images.length > 0 ? product.images[0] : fallbackImg}
                        alt={product.name}
                        className="w-10 h-10 rounded object-cover border"
                        onError={e => (e.currentTarget.src = fallbackImg)}
                      />
                    </td>
                    <td className="px-4 py-3 font-semibold">{product.name}</td>
                    <td className="px-4 py-3">{product.brand}</td>
                    <td className="px-4 py-3">Rs.{product.price}</td>
                    <td className="px-4 py-3">{product.discountPrice ? `Rs.${product.discountPrice}` : '-'}</td>
                    <td className="px-4 py-3">{product.category || '-'}</td>
                    <td className="px-2 py-3 text-center">
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-xs font-semibold"
                        onClick={async () => {
                          if (confirm(`Are you sure you want to delete product: ${product.name}?`)) {
                            const res = await deleteProduct(product.id);
                            if (res.success) {
                              window.location.reload();
                            } else {
                              alert('Failed to delete product: ' + (res.error || 'Unknown error'));
                            }
                          }
                        }}
                        title="Delete product"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              pagedData.map((req, idx) => {
                const products = Array.isArray(req.order.products) ? req.order.products : [];
                return (
                  <tr key={req.order.id || idx} className="hover:bg-yellow-50 transition">
                    <td className="px-4 py-3 font-semibold">{req.userName}</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">{req.order.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-2">
                        {products.length === 0 ? (
                          <span className="text-xs text-gray-400">No products</span>
                        ) : products.map((product: any, idx: number) => {
                          const img = product.mainImage || product.image || product.img || '/logo.png';
                          const name = product.name || product.title || 'Unnamed Product';
                          return (
                            <div key={product.id || idx} className="flex items-center gap-2 mb-1">
                              <img src={img} alt={name} className="w-8 h-8 object-cover rounded border bg-gray-100" onError={e => { (e.target as HTMLImageElement).src = '/logo.png'; }} />
                              <span className="font-medium text-gray-800">{name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{req.order.createdAt ? new Date(req.order.createdAt).toLocaleString() : ''}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded text-xs font-bold bg-yellow-100 text-yellow-700 whitespace-nowrap">Requested</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition text-xs font-semibold"
                        onClick={async () => {
                          const res = await fetch('/api/orders/status', {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ userId: req.userId, orderId: req.order.id, status: 'cancellation_approved' })
                          });
                          if (res.ok) {
                            window.location.reload();
                          } else {
                            alert('Failed to approve cancellation.');
                          }
                        }}
                        title="Approve cancellation"
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {pageCount > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious onClick={() => setPage((p) => Math.max(1, p - 1))} />
            </PaginationItem>
            {Array.from({ length: pageCount }).map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink isActive={page === i + 1} onClick={() => setPage(i + 1)}>
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext onClick={() => setPage((p) => Math.min(pageCount, p + 1))} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
