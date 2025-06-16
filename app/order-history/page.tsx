"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/ui/Footer';

export default function OrderHistoryPage() {
  const { user, isSignedIn } = useUser();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSignedIn) return;
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data.orders) ? data.orders : []);
        setLoading(false);
      })
      .catch(() => {
        setOrders([]);
        setLoading(false);
      });
  }, [isSignedIn]);

  return (
    <>
        <div className="min-h-screen px-14">
        <Navbar />
        <main className="flex-1  py-10  w-full">
            <h1 className="text-4xl font-extrabold mb-2 text-primary drop-shadow">Order History</h1>
            {isSignedIn && user && (
            <p className="text-lg mb-8 text-gray-700">Welcome, <span className="font-semibold text-primary">{user.firstName || user.username}</span>! Here are your recent orders:</p>
            )}
            {loading ? (
            <div className="text-gray-500">Loading...</div>
            ) : orders.length === 0 ? (
            <div className="text-gray-500">You have not placed any orders yet.</div>
            ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="min-w-full text-sm">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider rounded-tl-xl">Products</th>
                    <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Order #</th>
                    <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left font-semibold uppercase tracking-wider">Quantity</th>
                    <th className="px-4 py-3 text-right font-semibold uppercase tracking-wider">Total</th>
                    <th className="px-4 py-3 text-center font-semibold uppercase tracking-wider rounded-tr-xl">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {orders.map((order: any) => {
                    // Defensive: try to parse products if it's a string, array, or object
                    let products: any[] = [];
                    if (Array.isArray(order.products)) {
                      products = order.products;
                    } else if (typeof order.products === 'string') {
                      try {
                        const parsed = JSON.parse(order.products);
                        if (Array.isArray(parsed)) {
                          products = parsed;
                        } else if (parsed && typeof parsed === 'object') {
                          products = Object.values(parsed);
                        } else {
                          products = [];
                        }
                      } catch {
                        products = [];
                      }
                    } else if (order.products && typeof order.products === 'object') {
                      // If it's a plain object, check if it looks like a cart array (has numeric keys)
                      if (Object.keys(order.products).every(k => !isNaN(Number(k)))) {
                        products = Object.values(order.products);
                      } else if ('id' in order.products) {
                        products = [order.products];
                      } else {
                        products = Object.values(order.products);
                      }
                    }
                    // Filter out any null/undefined
                    products = products.filter(Boolean);
                    const total = products.reduce((sum: number, p: any) => sum + ((p?.discountPrice ?? p?.price ?? 0) * (p?.quantity ?? 1)), 0);
                    return (
                      <tr key={order.id} className="hover:bg-gray-50 transition">
                        {/* Product image and name */}
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-2">
                            {/* Removed debug JSON output */}
                            {products.length === 0 ? (
                              <span className="text-xs text-gray-400">No products</span>
                            ) : products.map((product: any, idx: number) => {
                              const img = product.mainImage || product.image || product.img || '/logo.png';
                              const name = product.name || product.title || 'Unnamed Product';
                              return (
                                <div key={product.id || idx} className="flex items-center gap-2 mb-1">
                                  <img src={img} alt={name} className="w-10 h-10 object-cover rounded border bg-gray-100" onError={e => { (e.target as HTMLImageElement).src = '/logo.png'; }} />
                                  <span className="font-medium text-gray-800">{name}</span>
                                </div>
                              );
                            })}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-600">{order.id}</td>
                        <td className="px-4 py-3 text-gray-700">{order.createdAt ? new Date(order.createdAt).toLocaleString() : ''}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700 whitespace-nowrap">Payment Successful</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-2">
                            {products.length === 0 ? (
                              <span className="text-xs text-gray-400">-</span>
                            ) : products.map((product: any, idx: number) => (
                              <div key={product.id || idx} className="text-xs text-center text-gray-700 mb-1">{product.quantity ?? 1}</div>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold text-right">Rs.{total.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          {order.status === 'cancellation_requested' ? (
                            <button className="inline-flex items-center gap-1 px-3 py-1 rounded bg-yellow-50 text-yellow-700 border border-yellow-200 text-xs font-semibold cursor-not-allowed" disabled>
                              Requested
                            </button>
                          ) : order.status === 'cancellation_approved' ? (
                            <button className="inline-flex items-center gap-1 px-3 py-1 rounded bg-green-50 text-green-700 border border-green-200 text-xs font-semibold cursor-not-allowed" disabled>
                              Approved Request
                            </button>
                          ) : (
                            <button
                              className="inline-flex items-center gap-1 px-3 py-1 rounded bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 hover:text-red-900 text-xs font-semibold transition"
                              onClick={async () => {
                                if (!user) return;
                                const res = await fetch('/api/orders/status', {
                                  method: 'PATCH',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ userId: user.id, orderId: order.id, status: 'cancellation_requested' })
                                });
                                if (res.ok) {
                                  setOrders(orders => orders.map(o => o.id === order.id ? { ...o, status: 'cancellation_requested' } : o));
                                } else {
                                  alert('Failed to request cancellation.');
                                }
                              }}
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                              Cancel Purchase
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            )}
            <Link href="/" className="inline-block mt-8 text-secondary bg-primary rounded-lg px-3 py-2 ">Back to Home</Link>
        </main>
        </div>
        <Footer />
    </>
    
  );
}
