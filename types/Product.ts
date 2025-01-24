export type Product = {
    id: string;
    name: string;
    mainImage: string;
    images: string[];
    price: number;
    discountPrice?: number | null;
    brand: string;
    category: string;
  };