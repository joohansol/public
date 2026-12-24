import { NextResponse } from 'next/server';
import { menus } from '@/data/menus';

export async function GET() {
  return NextResponse.json({
    cafe: 'Luna Cafe',
    count: menus.length,
    menus,
  });
}
