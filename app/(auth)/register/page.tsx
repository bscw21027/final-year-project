'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen w-full">
      <div className="grid h-screen max-w-[1400px] lg:grid-cols-2">
        <div className="flex flex-col px-8 py-10 lg:px-12">
          <div className="mb-8">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={100}
              height={80}
              className="text-primary"
            />
          </div>
          <div className="flex-1">
            <div className="mb-8">
              <h1 className="mb-2 text-3xl font-semibold">Create Your Account</h1>
              <p className="text-muted-foreground">
                Join us to access exclusive deals and manage your shopping.
              </p>
            </div>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <Button variant="outline" className="h-12">
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                >
                  {/* Google Icon */}
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Sign up with Google
              </Button>
              <Button variant="outline" className="h-12">
                <svg
                  className="mr-2 h-4 w-4"
                  fill="#1877F2"
                  viewBox="0 0 24 24"
                >
                  {/* Facebook Icon */}
                  <path d="M9.945 22v-8.834H7V9.485h2.945V6.54c0-3.043 1.926-4.54 4.64-4.54 1.3 0 2.418.097 2.744.14v3.18h-1.883c-1.476 0-1.82.703-1.82 1.732v2.433h3.68l-.736 3.68h-2.944L13.685 22"></path>
                </svg>
                Sign up with Facebook
              </Button>
            </div>
            <div className="mb-4 flex items-center">
              <div className="flex-1 border-t"></div>
              <span className="mx-4 text-sm text-muted-foreground">or</span>
              <div className="flex-1 border-t"></div>
            </div>
            <form className="mb-4 grid gap-6">
              <div>
                <label className="mb-2 block text-sm" htmlFor="username">
                  Username
                </label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm" htmlFor="email">
                  Email address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@company.com"
                  className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              {/* Password Field */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm" htmlFor="password">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="min. 8 chars"
                    className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-12 w-12"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="h-12 text-base">
                Register
              </Button>
            </form>
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
        <div className="relative hidden bg-gray-900 text-white lg:flex lg:flex-col">
          <div className="flex-1 px-12 py-10">
            <div className="pb-4">
              {/* <h2 className="mb-2 text-3xl text-white/90">
              Supercharge Your Shopping Experience
              </h2>
              <p className="text-white/80 pb-8">
              Get exclusive deals, manage orders, and track your purchases effortlessly.
              </p> */}
            </div>
            {/* <Image
              src="/main.png"
              width={600}
              height={400}
              alt="Dashboard preview"
              className="rounded-lg"
            /> */}
          </div>
          {/* <div className="flex items-center justify-between px-12 py-4">
            <Image
              src="/placeholder.svg?height=40&width=40"
              width={40}
              height={40}
              alt="WeChat"
              className="h-8"
            />
            <Image
              src="/placeholder.svg?height=40&width=120"
              width={120}
              height={40}
              alt="Booking.com"
              className="h-8"
            />
            <Image
              src="/placeholder.svg?height=40&width=120"
              width={120}
              height={40}
              alt="Google"
              className="h-8"
            />
            <Image
              src="/placeholder.svg?height=40&width=120"
              width={120}
              height={40}
              alt="Spotify"
              className="h-8"
            />
            <Image
              src="/placeholder.svg?height=40&width=80"
              width={80}
              height={40}
              alt="Stripe"
              className="h-8"
            />
          </div> */}
        </div>
      </div>
    </div>
  );
}
