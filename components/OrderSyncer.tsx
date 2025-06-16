import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";

export default function OrderSyncer({ user }: { user: any }) {
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    let products = cartItems && cartItems.length > 0 ? cartItems : [];
    // Try to get cart from localStorage if Zustand cart is empty
    if (products.length === 0) {
      try {
        const stored = localStorage.getItem("cart");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) products = parsed;
          else if (parsed && Array.isArray(parsed.items)) products = parsed.items;
        }
      } catch (e) {
        // ignore
      }
    }
    if (!products || !Array.isArray(products) || products.length === 0) return; // Don't post empty orders
    const order = {
      id: Date.now(),
      products,
      status: "processing",
      createdAt: new Date().toISOString(),
    };
    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order }),
    })
      .then((res) => {
        if (res.ok) {
          clearCart(user);
        }
      });
  }, [user, cartItems, clearCart]);

  return null;
}
