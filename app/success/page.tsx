"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useUser } from '@clerk/nextjs';
import OrderSyncer from '@/components/OrderSyncer';

export default function SuccessPage() {
  const { user, isSignedIn } = useUser();
  // Add a single, simple order notification to localStorage
  useEffect(() => {
    const stored = localStorage.getItem('nexsell_notifications');
    const notifications = stored ? JSON.parse(stored) : [];
    // Remove any previous order notifications to ensure only one
    const filtered = notifications.filter((n: any) => n.name !== "Your order was successfully placed. ");
    const now = new Date();
    filtered.unshift({
      id: Date.now(),
      name: "Your order was successfully placed. ",
      action: "Thank You for shopping with NexSell.",
      time: now.toLocaleString(),
      seen: false,
    });
    localStorage.setItem('nexsell_notifications', JSON.stringify(filtered));
  }, []);

  return (
    <>
      {isSignedIn && <OrderSyncer user={user} />}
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
    </>
  );
}
