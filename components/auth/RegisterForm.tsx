import { Eye, EyeOff } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { registerUser } from "@/actions/auth";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { username, email, password } = formData;
    try {
      await registerUser(username, email, password);
      alert("User registered successfully!");
      router.push('/login'); // Redirect to login page after successful registration
    } catch (error: any) {
      console.error("User registration failed:", error);
      setError(error.message);
    }
  };

  return (
    <form className="mb-4 grid gap-6" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      <div>
        <label className="mb-2 block text-sm" htmlFor="username">
          Username
        </label>
        <Input
          id="username"
          name="username"
          type="text"
          placeholder="Enter your username"
          className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
          value={formData.username}
          onChange={handleChange}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm" htmlFor="email">
          Email address
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="example@company.com"
          className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
          value={formData.email}
          onChange={handleChange}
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
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="min. 8 chars"
            className="h-12 focus:ring-2 focus:ring-primary focus:border-primary"
            value={formData.password}
            onChange={handleChange}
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
  );
}