import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    // Required fields from Product model
    const {
      name,
      category,
      brand,
      type,
      size,
      color,
      price,
      discountPrice,
      images,
      tags,
      description,
      features
    } = data;

    if (!name || !category || !brand || !type || !price || !images || images.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Find category by name (case-insensitive)
    let categoryRecord = await prisma.category.findFirst({
      where: { name: { equals: category, mode: 'insensitive' } },
    });
    if (!categoryRecord) {
      // Optionally, create the category if not found
      categoryRecord = await prisma.category.create({
        data: {
          name: category,
          slug: category.toLowerCase().replace(/\s+/g, '-'),
        },
      });
    }

    // Create product
    const product = await prisma.product.create({
      data: {
        name,
        categoryId: categoryRecord.id,
        brand,
        type,
        size: Array.isArray(size) ? size : (typeof size === 'string' ? size.split(',').map((s: string) => s.trim()) : []),
        color: Array.isArray(color) ? color : (typeof color === 'string' ? color.split(',').map((c: string) => c.trim()) : []),
        price: parseFloat(price),
        discountPrice: discountPrice ? parseFloat(discountPrice) : undefined,
        images,
        tags: Array.isArray(tags) ? tags : (typeof tags === 'string' ? tags.split(',').map((t: string) => t.trim()) : []),
        description: description || undefined,
        features: Array.isArray(features) ? features : (typeof features === 'string' ? features.split(',').map((f: string) => f.trim()) : []),
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const brand = searchParams.get('brand');
    if (!brand) {
      return NextResponse.json({ error: 'Missing brand parameter' }, { status: 400 });
    }
    const products = await prisma.product.findMany({
      where: { brand: { equals: brand, mode: 'insensitive' } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(products);
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
