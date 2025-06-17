import { NextRequest, NextResponse } from 'next/server';
import { getSellerAndRoomForProduct } from '@/actions/getSellerAndRoomForProduct';

// POST /api/chat/room
export async function POST(req: NextRequest) {
  const { productId, customerId } = await req.json();
  if (!productId || !customerId) {
    return NextResponse.json({ error: 'Missing productId or customerId' }, { status: 400 });
  }
  const result = await getSellerAndRoomForProduct(productId, customerId);
  if (!result) {
    return NextResponse.json({ error: 'No seller or product found' }, { status: 404 });
  }
  return NextResponse.json(result);
}
