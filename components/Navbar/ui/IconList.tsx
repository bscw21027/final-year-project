import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Bell, ShoppingCart, X, EllipsisVertical } from 'lucide-react';
import { UserButton, useUser, SignInButton, SignUpButton } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';
import { loadStripe } from '@stripe/stripe-js';


interface Message {
  id: number;
  name: string;
  message: string;
  time: string;
}

interface Notification {
  id: number;
  name: string;
  action: string;
  time: string;
  seen?: boolean; // Add seen property
}

interface CartItem {
  id: number;
  product: string;
  price: string;
  quantity: number;
}

function generateRandomData<T extends 'message' | 'notification' | 'cart'>(type: T, count: number): T extends 'message' ? Message[] : T extends 'notification' ? Notification[] : CartItem[] {
  const data = [];
  const names = ['Alice', 'Bob', 'Charlie', 'David', 'Eva'];
  const products = ['T-shirt', 'Jeans', 'Sneakers', 'Watch', 'Backpack'];
  const actions = ['liked your post', 'commented on your photo', 'shared your product', 'mentioned you', 'followed you'];

  for (let i = 0; i < count; i++) {
    if (type === 'message') {
      data.push({
        id: i,
        name: names[Math.floor(Math.random() * names.length)],
        message: `Hey, how are you doing?`,
        time: `${Math.floor(Math.random() * 59) + 1}m ago`,
      } as Message);
    } else if (type === 'notification') {
      data.push({
        id: i,
        name: names[Math.floor(Math.random() * names.length)],
        action: actions[Math.floor(Math.random() * actions.length)],
        time: `${Math.floor(Math.random() * 59) + 1}m ago`,
      } as Notification);
    } else if (type === 'cart') {
      data.push({
        id: i,
        product: products[Math.floor(Math.random() * products.length)],
        price: (Math.random() * 100).toFixed(2),
        quantity: Math.floor(Math.random() * 3) + 1,
      } as CartItem);
    }
  }

  return data as any; // TypeScript can't infer narrowing types on array creation well, so we use 'as any'
}

export default function Component() {
  const { isSignedIn, user } = useUser();
  const router = useRouter();
  const [messages] = useState<Message[]>(generateRandomData('message', 3) as Message[]);
  // Change notifications to be stateful and allow adding new notifications
  const [notifications, setNotifications] = useState<Notification[]>(generateRandomData('notification', 5) as Notification[]);
  // Use Zustand cart store
  const cartItems = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const loadCartFromServer = useCartStore((state) => state.loadCartFromServer);
  const syncCartToServer = useCartStore((state) => state.syncCartToServer);

  // Load cart from server on login
  useEffect(() => {
    if (isSignedIn && user) {
      loadCartFromServer(user);
    }
  }, [isSignedIn, user, loadCartFromServer]);

  // Sync cart to server on cart changes (for logged-in users)
  useEffect(() => {
    if (isSignedIn && user) {
      syncCartToServer(user);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItems, isSignedIn, user]);

  const [loadingSeller, setLoadingSeller] = useState(false);

  useEffect(() => {
    const handleRouteChange = () => setLoadingSeller(false);
    // Listen for route change events
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Handler for seller navigation
  const handleSellerNav = async () => {
    if (!user) return;
    setLoadingSeller(true);
    try {
      const res = await fetch(`/api/seller/check-seller?clerkUserId=${user.id}`);
      const data = await res.json();
      if (data.seller) {
        router.push('/seller/dashboard');
      } else {
        router.push('/seller/setup');
      }
      // Do not setLoadingSeller(false) here; let route change event handle it
    } catch {
      setLoadingSeller(false);
    }
  };

  // Calculate total cart price
  const totalCartPrice = cartItems.reduce(
    (total, item) => total + ((item.discountPrice ?? item.price) * item.quantity),
    0
  ).toFixed(2);

  const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

  async function handleCheckout() {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cartItems }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else {
      alert(data.error || 'Checkout failed');
    }
  }

  // Add a notification (can be called from anywhere)
  function addNotification(notification: Notification) {
    setNotifications((prev) => {
      const updated = [notification, ...prev];
      localStorage.setItem('nexsell_notifications', JSON.stringify(updated));
      return updated;
    });
  }

  // Remove a notification by id
  function removeNotification(id: number) {
    setNotifications((prev) => {
      const updated = prev.filter(n => n.id !== id);
      localStorage.setItem('nexsell_notifications', JSON.stringify(updated));
      return updated;
    });
  }

  // Mark notifications as seen
  function markNotificationsAsSeen() {
    setNotifications((prev) => {
      const cleared = prev.map(n => ({ ...n, seen: true }));
      localStorage.setItem('nexsell_notifications', JSON.stringify(cleared));
      return cleared;
    });
  }

  // Count unseen notifications
  const unseenCount = notifications.filter(n => !n.seen).length;

  // Load notifications from localStorage on mount and whenever the dropdown is opened
  useEffect(() => {
    const stored = localStorage.getItem('nexsell_notifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="text-foreground">
      <div className="max-w-7xl mx-auto flex items-center justify-center space-x-6">
        {/* Messages Dropdown */}
        {isSignedIn && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label="Messages">
                <MessageSquare className="h-5 w-5" />
                {messages.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0"
                  >
                    {messages.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Messages</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {messages.map((message) => (
                <DropdownMenuItem key={message.id} className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{message.name}</p>
                    <p className="text-xs text-muted-foreground">{message.message}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{message.time}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Notifications Dropdown */}
        {isSignedIn && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                {unseenCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0"
                  >
                    {unseenCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80" onPointerEnter={markNotificationsAsSeen}>
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.length === 0 ? (
                <div className="text-center text-gray-400 py-8">No notifications.</div>
              ) : notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex items-center space-x-2 group">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{notification.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {notification.action.includes('Order Placed') ? (
                        <span className="text-primary">🛒 {notification.action}</span>
                      ) : (
                        <span>{notification.name} {notification.action}</span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                  <button
                    className="ml-2 text-primary hover:text-red-500 opacity-70 group-hover:opacity-100 transition"
                    aria-label="Remove Notification"
                    onClick={(e) => { e.stopPropagation(); removeNotification(notification.id); }}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Cart Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Shopping Cart">
              <ShoppingCart className="h-5 w-5" />
              {cartItems.length > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0"
                >
                  {cartItems.length}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Shopping Cart</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-400 py-8">Your cart is empty.</div>
            ) : cartItems.map((item) => (
              <DropdownMenuItem key={item.id + (item.size || '') + (item.color || '')} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  {item.size && <p className="text-xs text-muted-foreground">Size: {item.size}</p>}
                  {item.color && <p className="text-xs text-muted-foreground">Color: {item.color}</p>}
                </div>
                <div className="flex items-center space-x-2">
                  <p className="text-sm">Rs.{((item.discountPrice ?? item.price) * item.quantity).toFixed(2)}</p>
                  <Button variant="ghost" size="icon" className="h-6 w-6" aria-label="Remove Item" onClick={() => removeFromCart(item.id, item.size, item.color, isSignedIn ? user : undefined)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <div className="flex w-full justify-between items-center">
                <p className="text-sm font-medium">Total</p>
                <p className="text-sm font-bold">Rs.{totalCartPrice}</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Button className="w-full" size="sm" onClick={handleCheckout} disabled={cartItems.length === 0}>
                Checkout
              </Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile Dropdown */}
        {isSignedIn ? (
          <>
            <UserButton />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="More Options">
                  <EllipsisVertical className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild className="w-full bg-white text-primary cursor-pointer mb-1">
                  <button onClick={handleSellerNav} className="w-full text-left px-2 py-1 flex items-center gap-2" disabled={loadingSeller} style={loadingSeller ? { opacity: 0.7, pointerEvents: 'none' } : {}}>
                    Sign Up as Seller
                    {loadingSeller && (
                      <svg className="animate-spin h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                      </svg>
                    )}
                  </button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="w-full bg-white text-primary cursor-pointer">
                  <button onClick={handleSellerNav} className="w-full text-left px-2 py-1 flex items-center gap-2" disabled={loadingSeller} style={loadingSeller ? { opacity: 0.7, pointerEvents: 'none' } : {}}>
                    Sign In as Seller
                    {loadingSeller && (
                      <svg className="animate-spin h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                      </svg>
                    )}
                  </button>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="w-full bg-white text-primary cursor-pointer">
                  <button onClick={() => router.push('/order-history')} className="w-full text-left px-2 py-1 flex items-center gap-2">
                    Order History
                  </button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <>
            <SignUpButton mode="modal">
              <Button className='bg-primary rounded-lg text-white'>Sign Up</Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button className='bg-primary rounded-lg text-white'>Sign In</Button>
            </SignInButton>
          </>
        )}
      </div>
    </div>
  );
}