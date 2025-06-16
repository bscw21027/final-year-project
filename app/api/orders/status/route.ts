import { getAuth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// PATCH: Update the status of a specific order for a user
export async function PATCH(req: NextRequest) {
  try {
    const { userId, orderId, status } = await req.json();
    if (!userId || !orderId || !status) {
      return NextResponse.json({ error: 'Missing userId, orderId, or status' }, { status: 400 });
    }
    const user = await prisma.user.findUnique({ where: { clerkUserId: userId } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    let ordersArr: any[] = [];
    if (typeof user.orders === 'string') {
      try { ordersArr = JSON.parse(user.orders); } catch { ordersArr = []; }
    } else if (Array.isArray(user.orders)) {
      ordersArr = user.orders;
    } else if (user.orders && typeof user.orders === 'object') {
      try { ordersArr = Array.isArray((user.orders as unknown)) ? (user.orders as unknown as any[]) : Object.values(user.orders as object); } catch { ordersArr = []; }
    }
    let updated = false;
    const updatedOrders = ordersArr.map(order => {
      if (order.id === orderId) {
        updated = true;
        return { ...order, status };
      }
      return order;
    });
    if (!updated) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    await prisma.user.update({
      where: { clerkUserId: userId },
      data: { orders: updatedOrders },
    });
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: 'Unexpected error' }, { status: 500 });
  }
}
