'use client';

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    setLoading(true);
    setError(null);  // Reset error state

    // Attempt to sign in using credentials provider
    // const result = await signIn("credentials", { email, password, redirect: false });

    setLoading(false);

    // if (result?.error) {
    //   setError(result.error);  // Display error message if sign-in fails
    // } else {
    //   // Redirect to a page after successful login, e.g., dashboard
    //   router.push("/dashboard");
    // }
  };

  return (
    <form className="mb-4 grid gap-6" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
          <span className="absolute top-0 bottom-0 right-0 px-4 py-3">
            <svg className="fill-current h-6 w-6 text-red-500" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <title>Close</title>
              <path d="M14.348 5.652a1 1 0 00-1.414 0L10 8.586 7.066 5.652a1 1 0 10-1.414 1.414L8.586 10l-2.934 2.934a1 1 0 101.414 1.414L10 11.414l2.934 2.934a1 1 0 001.414-1.414L11.414 10l2.934-2.934a1 1 0 000-1.414z"/>
            </svg>
          </span>
        </div>
      )}
      <div>
        <label className="mb-2 block text-sm" htmlFor="email">
          Email address
        </label>
        <Input
          id="email"
          type="email"
          placeholder="example@company.com"
          name="email"
          className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
        />
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="block text-sm" htmlFor="password">
            Password
          </label>
          {/* <Button variant="outline" className="h-auto p-0">
            Forgot password?
          </Button> */}
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="min. 8 chars"
            name="password"
            className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
          />
          {/* <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0 h-12 w-12"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button> */}
        </div>
      </div>
      <Button
        type="submit"
        className={`h-12 text-base ${loading ? "bg-gray-600" : "bg-blue-600"} rounded-md w-full px-12 py-3 text-sm font-medium text-white`}
        disabled={loading}
      >
        {loading ? "Loading..." : "Sign in"}
      </Button>
    </form>
  );
}
