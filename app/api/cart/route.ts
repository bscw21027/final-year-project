import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

// GET /api/cart - fetch the current user's cart
export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const user = await prisma.user.findUnique({ where: { clerkUserId: userId } });
  return NextResponse.json({ cart: user?.cart ?? [] });
}

// POST /api/cart - update the current user's cart
export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { cart } = body;
    if (!Array.isArray(cart)) {
      return NextResponse.json({ error: 'Invalid cart data' }, { status: 400 });
    }
    await prisma.user.update({ where: { clerkUserId: userId }, data: { cart } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Cart update error:', error);
    return NextResponse.json({ error: 'Server error', details: error && typeof error === 'object' && 'message' in error ? error.message : String(error) }, { status: 500 });
  }
}
