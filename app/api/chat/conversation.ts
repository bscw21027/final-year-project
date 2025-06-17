import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/chat/conversation
export async function POST(req: NextRequest) {
  const { customerId, sellerId } = await req.json();
  if (!customerId || !sellerId) {
    return NextResponse.json({ error: 'Missing customerId or sellerId' }, { status: 400 });
  }

  // Find existing conversation
  let conversation = await prisma.conversation.findFirst({
    where: { customerId, sellerId },
  });

  // If not found, create new
  if (!conversation) {
    conversation = await prisma.conversation.create({
      data: { customerId, sellerId },
    });
  }

  return NextResponse.json(conversation);
}
