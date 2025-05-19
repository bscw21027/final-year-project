import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    console.log('[API] /api/seller/setup GET')
    return NextResponse.json({ status: 'ok' })
}

export async function POST(req: NextRequest) {
    console.log('[API] /api/seller/setup POST')
    try {
        const { brandName, profileUrl, coverUrl } = await req.json()
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        if (!brandName || !profileUrl || !coverUrl) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // Debug logging
        console.log('Seller setup:', { userId, brandName, profileUrl, coverUrl })

        // Update user
        const userUpdate = await prisma.user.updateMany({
            where: { clerkUserId: userId },
            data: {
                seller: true,
                brandName,
                brandProfilePicUrl: profileUrl,
                brandCoverPhotoUrl: coverUrl,
            },
        })

        // Debug logging
        console.log('User update result:', userUpdate)

        // Upsert brand
        const brandUpsert = await prisma.brand.upsert({
            where: { name: brandName },
            update: {
                profilePicUrl: profileUrl,
                coverPhotoUrl: coverUrl,
            },
            create: {
                name: brandName,
                profilePicUrl: profileUrl,
                coverPhotoUrl: coverUrl,
            },
        })

        // Debug logging
        console.log('Brand upsert result:', brandUpsert)

        return NextResponse.json({ success: true })
    } catch (err: any) {
        console.error('Seller setup API error:', err)
        // Always return JSON
        return NextResponse.json({ error: err?.message || 'Server error' }, { status: 500 })
    }
}

// Catch-all for unsupported methods
export async function handler(req: NextRequest) {
    console.log('[API] /api/seller/setup UNSUPPORTED METHOD:', req.method)
    return NextResponse.json({ error: 'Method Not Allowed' }, { status: 405 })
}
