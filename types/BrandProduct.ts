export interface BrandProduct {
  id: string;
  name: string;
  mainImage: string;
  images: string[];
  price: number;
  discountPrice: number | null;
  brand: string; // Updated to string to match the MongoDB data
  category: {
    id: string;
    name: string;
  } | null; // Category can be null
  type: string;
  size: string[];
  color: string[];
  tags: string[];
  rating: number | null;
  ratingCount: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}