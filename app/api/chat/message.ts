import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const { conversationId, senderId, receiverId, content } = await req.json();
  if (!conversationId || !senderId || !receiverId || !content) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const message = await prisma.message.create({
    data: {
      conversationId,
      senderId,
      receiverId,
      content,
    },
  });

  return NextResponse.json(message);
}
