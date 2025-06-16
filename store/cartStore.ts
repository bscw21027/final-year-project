import { create } from 'zustand';
import { persist, PersistOptions } from 'zustand/middleware';
import { UserResource } from '@clerk/types';

export type CartItem = {
  id: string;
  name: string;
  mainImage: string;
  price: number;
  discountPrice?: number | null;
  brand: string;
  size?: string;
  color?: string;
  quantity: number;
};

interface CartState {
  items: CartItem[];
  addToCart: (item: CartItem, user?: UserResource | null) => void;
  removeFromCart: (id: string, size?: string, color?: string, user?: UserResource | null) => void;
  updateQuantity: (id: string, quantity: number, size?: string, color?: string, user?: UserResource | null) => void;
  clearCart: (user?: UserResource | null) => void;
  loadCartFromServer: (user: UserResource) => Promise<void>;
  syncCartToServer: (user: UserResource) => Promise<void>;
}

async function fetchCartFromServer() {
  const res = await fetch('/api/cart');
  if (!res.ok) return [];
  const data = await res.json();
  return data.cart || [];
}

async function postCartToServer(cart: CartItem[]) {
  await fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cart }),
  });
}

type CartPersist = PersistOptions<CartState>;

export const useCartStore = create<CartState>()(
  persist<CartState>(
    (set, get) => ({
      items: [],
      addToCart: (item, user) => {
        set((state) => {
          const idx = state.items.findIndex(
            (i) => i.id === item.id && i.size === item.size && i.color === item.color
          );
          let items;
          if (idx > -1) {
            items = [...state.items];
            items[idx].quantity += item.quantity;
          } else {
            items = [...state.items, item];
          }
          if (user) postCartToServer(items);
          return { items };
        });
      },
      removeFromCart: (id, size, color, user) => {
        set((state) => {
          const items = state.items.filter(
            (i) => !(i.id === id && i.size === size && i.color === color)
          );
          if (user) postCartToServer(items);
          return { items };
        });
      },
      updateQuantity: (id, quantity, size, color, user) => {
        set((state) => {
          const items = state.items.map((i) =>
            i.id === id && i.size === size && i.color === color ? { ...i, quantity } : i
          );
          if (user) postCartToServer(items);
          return { items };
        });
      },
      clearCart: (user) => {
        set(() => {
          if (user) postCartToServer([]);
          return { items: [] };
        });
      },
      loadCartFromServer: async (user) => {
        if (!user) return;
        const cart = await fetchCartFromServer();
        set({ items: cart });
      },
      syncCartToServer: async (user) => {
        if (!user) return;
        const items = get().items;
        await postCartToServer(items);
      },
    }),
    {
      name: 'cart', // localStorage key
      partialize: (state) => ({ items: state.items }) as unknown as CartState,
    }
  )
);
