"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function SuccessPage() {
  // Add a single, detailed order notification to localStorage
  useEffect(() => {
    const stored = localStorage.getItem('nexsell_notifications');
    const notifications = stored ? JSON.parse(stored) : [];
    // Try to get product details from localStorage cart (if available)
    let productSummary = '';
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      if (cart.length > 0) {
        productSummary = cart.map((item: any) => `${item.name} (x${item.quantity})`).join(', ');
      }
    } catch {}
    const now = new Date();
    notifications.unshift({
      id: Date.now(),
      name: "Order Placed",
      action: `Order Placed Successfully!${productSummary ? ' Products: ' + productSummary + '.' : ''} Your payment was received and your order is being processed. You will receive updates soon.`,
      time: now.toLocaleString(),
      seen: false,
    });
    localStorage.setItem('nexsell_notifications', JSON.stringify(notifications));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full text-center border border-green-100 animate-fade-in">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-green-100 rounded-full p-4 mb-4 animate-bounce-in">
            <svg className="h-14 w-14 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="12" cy="12" r="10" strokeWidth="2" className="text-green-200" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12l2 2 4-4" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold mb-2 text-green-600 drop-shadow">Payment Successful!</h1>
        </div>
        <p className="text-lg mb-2 font-medium text-gray-800">Thank you for your purchase 🎉</p>
        <p className="text-gray-500 mb-6">Your order has been placed and is being processed.<br />You will receive an order confirmation soon in your notifications.</p>
        <Link href="/" className="inline-block px-8 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary-dark transition font-semibold text-lg">Continue Shopping</Link>
      </div>
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: none; }
        }
        .animate-fade-in { animation: fade-in 0.7s cubic-bezier(.4,0,.2,1) both; }
        @keyframes bounce-in {
          0% { transform: scale(0.7); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
        .animate-bounce-in { animation: bounce-in 0.7s cubic-bezier(.4,0,.2,1) both; }
      `}</style>
    </div>
  );
}
