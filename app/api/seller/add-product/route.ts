import { NextRequest, NextResponse } from "next/server";
import { addProduct } from "@/actions/addProduct";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const product = await addProduct(data);
    return NextResponse.json(product, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Failed to add product" }, { status: 400 });
  }
}
