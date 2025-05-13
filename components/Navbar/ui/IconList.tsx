import { useState } from 'react';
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
  const { isSignedIn } = useUser();
  const [messages] = useState<Message[]>(generateRandomData('message', 3) as Message[]);
  const [notifications] = useState<Notification[]>(generateRandomData('notification', 5) as Notification[]);
  const [cartItems] = useState<CartItem[]>(generateRandomData('cart', 2) as CartItem[]);
  const totalCartPrice = cartItems
    .reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0)
    .toFixed(2);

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
                {notifications.length > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0"
                  >
                    {notifications.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{notification.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{notification.name}</span> {notification.action}
                    </p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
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
              {isSignedIn && cartItems.length > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0"
                >
                  {cartItems.length}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          {isSignedIn && (
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Shopping Cart</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {cartItems.map((item) => (
                <DropdownMenuItem key={item.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.product}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <p className="text-sm">${(parseFloat(item.price) * item.quantity).toFixed(2)}</p>
                    <Button variant="ghost" size="icon" className="h-6 w-6" aria-label="Remove Item">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="flex w-full justify-between items-center">
                  <p className="text-sm font-medium">Total</p>
                  <p className="text-sm font-bold">${totalCartPrice}</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Button className="w-full" size="sm">
                  Checkout
                </Button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          )}
        </DropdownMenu>

        {/* Profile Dropdown */}
        {isSignedIn ? (
          <UserButton />
        ) : (
          <>
            <SignUpButton mode="modal">
              <Button className='bg-primary rounded-lg text-white'>Sign Up</Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button className='bg-primary rounded-lg text-white'>Sign In</Button>
            </SignInButton>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="More Options">
                <EllipsisVertical className="h-5 w-5" />
              </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
              <DropdownMenuItem asChild className="w-full bg-white text-primary cursor-pointer mb-1">
                <SignUpButton mode="modal" unsafeMetadata={{ signUpAs: 'seller' }}>
                  <Button>Sign Up as Seller</Button>
                </SignUpButton>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="w-full bg-white text-primary cursor-pointer">
                <SignInButton mode="modal">
                  <Button>Sign In as Seller</Button>
                </SignInButton>
              </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>
    </div>
  );
}