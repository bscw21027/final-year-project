import { prisma } from '@/lib/prisma';
import { BrandProduct } from "@/types/BrandProduct";
import util from 'util';

export interface AddProductInput {
  name: string;
  categoryId: string;
  type: string;
  size: string[];
  color: string[];
  price: number;
  discountPrice?: number | null;
  tags: string[];
  description: string;
  features: string[];
  images: string[];
  brand: string; // brand name
}

export async function addProduct(input: AddProductInput): Promise<BrandProduct> {
  // Validate required fields
  if (!input.name || !input.categoryId || !input.price || !input.images.length || !input.brand) {
    console.error('Missing required fields', input);
    throw new Error("Missing required fields");
  }
  if (input.discountPrice && input.discountPrice >= input.price) {
    console.error('Discount price invalid', input.discountPrice, input.price);
    throw new Error("Discount price must be lower than the regular price.");
  }

  // Check if brand exists
  const brand = await prisma.brand.findUnique({ where: { name: input.brand } });
  if (!brand) {
    console.error('Brand not found', input.brand);
    throw new Error("Brand not found");
  }

  // Check if category exists
  const category = await prisma.category.findUnique({ where: { id: input.categoryId } });
  if (!category) {
    console.error('Category not found', input.categoryId);
    throw new Error("Category not found");
  }

  try {
    // Prisma MongoDB: categoryId must be undefined/null if not present
    const categoryId = input.categoryId ? input.categoryId : undefined;
    const prismaData = {
      name: input.name,
      categoryId,
      type: input.type,
      size: input.size,
      color: input.color,
      price: input.price,
      discountPrice: input.discountPrice ?? null,
      tags: input.tags,
      description: input.description || null,
      features: input.features,
      images: input.images,
      brand: brand.name,
    };
    console.log('Creating product with data:', util.inspect(prismaData, { depth: 5 }));
    const product = await prisma.product.create({
      data: prismaData,
      include: { category: true },
    });
    return {
      ...product,
      mainImage: product.images && product.images.length > 0 ? product.images[0] : "",
    };
  } catch (err: any) {
    console.error('Prisma error:', util.inspect(err, { depth: 5 }));
    throw new Error(err?.message || "Failed to add product");
  }
}
