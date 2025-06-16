import { getAuth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// GET: Get all orders for the current user
export async function GET(req: NextRequest) {
  try {
    const { userId } = getAuth(req);
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const user = await prisma.user.findUnique({ where: { clerkUserId: userId } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    // Parse orders as array if needed
    let ordersArr: any[] = [];
    if (typeof user.orders === 'string') {
      try {
        ordersArr = JSON.parse(user.orders);
      } catch {
        ordersArr = [];
      }
    } else if (Array.isArray(user.orders)) {
      ordersArr = user.orders;
    } else if (user.orders && typeof user.orders === 'object') {
      try {
        ordersArr = Array.isArray((user.orders as unknown)) ? (user.orders as unknown as any[]) : Object.values(user.orders as object);
      } catch {
        ordersArr = [];
      }
    }
    return NextResponse.json({ orders: ordersArr });
  } catch (e) {
    return NextResponse.json({ orders: [], error: 'Unexpected error' }, { status: 500 });
  }
}

// POST: Add a new order to the user's order history
export async function POST(req: NextRequest) {
  const { userId } = getAuth(req);
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { clerkUserId: userId } });
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
  const body = await req.json();
  const { order } = body;
  if (!order) return NextResponse.json({ error: 'Missing order data' }, { status: 400 });

  // Debug log
  console.log('Received order:', JSON.stringify(order, null, 2));

  // Ensure products is a non-empty array
  if (!order.products || !Array.isArray(order.products) || order.products.length === 0) {
    console.log('Rejected order: products missing or empty', order.products);
    return NextResponse.json({ error: 'Order must have at least one product.' }, { status: 400 });
  }

  let existingOrders: any[] = [];
  if (typeof user.orders === 'string') {
    try {
      existingOrders = JSON.parse(user.orders);
      if (!Array.isArray(existingOrders)) existingOrders = [];
    } catch {
      existingOrders = [];
    }
  } else if (Array.isArray(user.orders)) {
    existingOrders = user.orders;
  } else if (user.orders && typeof user.orders === 'object') {
    try {
      existingOrders = Array.isArray((user.orders as unknown)) ? (user.orders as unknown as any[]) : Object.values(user.orders as object);
    } catch {
      existingOrders = [];
    }
  }

  const updatedOrders = [order, ...existingOrders];
  await prisma.user.update({ where: { clerkUserId: userId }, data: { orders: updatedOrders } });
  console.log('Order saved. Total orders:', updatedOrders.length);
  return NextResponse.json({ success: true });
}
