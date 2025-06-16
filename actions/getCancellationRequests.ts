import { prisma } from '@/lib/prisma';

export async function getCancellationRequests() {
  // Get all users with orders
  const users = await prisma.user.findMany();
  const requests: Array<{
    userId: string;
    userName: string;
    order: any;
  }> = [];
  for (const user of users) {
    let ordersArr: any[] = [];
    if (typeof user.orders === 'string') {
      try { ordersArr = JSON.parse(user.orders); } catch { ordersArr = []; }
    } else if (Array.isArray(user.orders)) {
      ordersArr = user.orders;
    } else if (user.orders && typeof user.orders === 'object') {
      try { ordersArr = Array.isArray((user.orders as unknown)) ? (user.orders as unknown as any[]) : Object.values(user.orders as object); } catch { ordersArr = []; }
    }
    for (const order of ordersArr) {
      if (order.status === 'cancellation_requested') {
        requests.push({
          userId: user.clerkUserId,
          userName: user.firstName || user.email || user.id,
          order,
        });
      }
    }
  }
  return requests;
}
