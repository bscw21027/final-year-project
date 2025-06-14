import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { brandId, clerkUserId } = await req.json();
    if (!brandId || !clerkUserId) {
      return NextResponse.json({ error: 'Missing brandId or clerkUserId' }, { status: 400 });
    }
    // Delete the brand
    await prisma.brand.delete({ where: { id: brandId } });
    // Remove brand info from user
    await prisma.user.updateMany({
      where: { clerkUserId },
      data: {
        brandName: null,
        brandProfilePicUrl: null,
        brandCoverPhotoUrl: null,
        seller: false,
      },
    });
    // Optionally, you may want to delete products for this brand as well
    // await prisma.product.deleteMany({ where: { brand: ... } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
