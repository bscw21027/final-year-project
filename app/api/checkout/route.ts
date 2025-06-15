import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-05-28.basil' });

export async function POST(req: NextRequest) {
  try {
    const { cartItems } = await req.json();
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json({ error: 'No cart items provided' }, { status: 400 });
    }
    const line_items = cartItems.map((item: any) => ({
      price_data: {
        currency: 'pkr', // Changed from 'usd' to 'pkr' for Pakistan Rupee
        product_data: {
          name: item.name,
          images: item.mainImage ? [item.mainImage] : [],
        },
        unit_amount: Math.round((item.discountPrice ?? item.price) * 100),
      },
      quantity: item.quantity,
    }));
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${req.nextUrl.origin}/success`,
      cancel_url: `${req.nextUrl.origin}/cart`,
    });
    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json({ error: error.message || 'Stripe error' }, { status: 500 });
  }
}
