import { NextResponse } from 'next/server';
import { getAllCategories } from '@/actions/getAllCategories';

export async function GET() {
  try {
    const categories = await getAllCategories();
    // Return as { name: id }
    const map: Record<string, string> = {};
    for (const cat of categories) {
      map[cat.name] = cat.id;
    }
    return NextResponse.json({ map });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}
