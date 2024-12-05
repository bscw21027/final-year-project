'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LoginForm from "@/components/auth/LoginForm";
import { Eye, EyeOff} from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

export default function Login() {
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
              <h1 className="mb-2 text-3xl font-semibold">Get Started Now</h1>
              <p className="text-muted-foreground">
                Enter your credentials to access your account
              </p>
            </div>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              {/* <Button variant="outline" className="h-12">
                <svg
                  className="mr-2 h-4 w-4"
                  viewBox="0 0 24 24"
                >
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
                Log in with Google
              </Button> */}
              {/* <Button variant="outline" className="h-12">
                <svg
                  className="mr-2 h-4 w-4"
                  fill="#1877F2"
                  viewBox="0 0 24 24"
                >
                  <path d="M9.945 22v-8.834H7V9.485h2.945V6.54c0-3.043 1.926-4.54 4.64-4.54 1.3 0 2.418.097 2.744.14v3.18h-1.883c-1.476 0-1.82.703-1.82 1.732v2.433h3.68l-.736 3.68h-2.944L13.685 22"></path>
                </svg>
                Log in with Facebook
              </Button> */}
            </div>
            <div className="mb-4 flex items-center">
              <div className="flex-1 border-t"></div>
              <span className="mx-4 text-sm text-muted-foreground">or</span>
              <div className="flex-1 border-t"></div>
            </div>
            <LoginForm />
            <p className="text-sm text-muted-foreground">
              Don't have an account?
              <Link href="/register" className="pl-1 text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
        <div className="relative hidden bg-gray-900 text-white lg:flex lg:flex-col">
          <div className="flex-1 px-12 py-10">
            {/* <Image
              src="/main.png"
              width={600}
              height={400}
              alt="Dashboard preview"
              className="rounded-lg"
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
}