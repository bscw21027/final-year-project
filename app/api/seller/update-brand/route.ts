import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    if (!data.brandId) {
      return NextResponse.json({ error: "Brand ID is required" }, { status: 400 });
    }
    // Update the brand in your database (adjust logic as needed)
    const updated = await prisma.brand.update({
      where: { id: data.brandId },
      data: {
        name: data.brandName,
        profilePicUrl: data.profilePicUrl,
        coverPhotoUrl: data.coverPhotoUrl,
      },
    });

    // Only update the user who is currently editing this brand
    // If you have clerkUserId in the request/session, use that. Otherwise, update by brandId on user.
    // Here, let's assume the frontend user is authenticated and sends their clerkUserId (or you can get it from session)
    if (data.clerkUserId) {
      await prisma.user.updateMany({
        where: { clerkUserId: data.clerkUserId },
        data: {
          brandName: updated.name,
          brandProfilePicUrl: updated.profilePicUrl,
          brandCoverPhotoUrl: updated.coverPhotoUrl,
        },
      });
    } else if (data.brandId) {
      // fallback: update user(s) whose brandName matches the old name and who are not null
      await prisma.user.updateMany({
        where: { brandName: data.oldBrandName },
        data: {
          brandName: updated.name,
          brandProfilePicUrl: updated.profilePicUrl,
          brandCoverPhotoUrl: updated.coverPhotoUrl,
        },
      });
    }

    return NextResponse.json({ success: true, brand: updated });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
