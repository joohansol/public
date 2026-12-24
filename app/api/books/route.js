import { NextResponse } from 'next/server';
import books from '@/data/books';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get('genre');

  if (genre && genre !== 'all') {
    const filtered = books.filter((book) => book.genre === genre);
    return NextResponse.json(filtered);
  }

  return NextResponse.json(books);
}
