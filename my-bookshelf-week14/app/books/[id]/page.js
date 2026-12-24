import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import books from '@/data/books';

const genreLabels = {
  novel: '📖 소설',
  essay: '✍️ 에세이',
  it: '💻 IT',
  poem: '🌸 시',
};

async function getBookById(id) {
  'use cache';
  return books.find((b) => String(b.id) === String(id));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBookById(id);

  if (!book) {
    return {
      title: '도서를 찾을 수 없음',
    };
  }

  return {
    title: book.title,
    description: `${book.author} 저 · ${genreLabels[book.genre] || book.genre} · 별점 ${book.rating}점`,
  };
}

async function BookDetailContent({ params }) {
  const { id } = await params;
  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  const stars = '★'.repeat(book.rating) + '☆'.repeat(5 - book.rating);

  return (
    <article className="detail-card">
      <div className="detail-header">
        <span className="genre-badge">{genreLabels[book.genre] || book.genre}</span>
        {book.isBest && <span className="best">BEST</span>}
      </div>
      <h1 className="detail-title">{book.title}</h1>
      <p className="detail-author">저자: {book.author}</p>
      <p className="stars" style={{ fontSize: '18px' }}>
        {stars} ({book.rating} / 5)
      </p>
      <p className="detail-status">
        독서 상태: <strong>{book.isRead ? '✅ 다 읽음' : '📖 읽는 중'}</strong>
      </p>
      <div className="card-actions" style={{ marginTop: '24px' }}>
        <Link href="/" className="back-link">
          ← 책장으로 돌아가기
        </Link>
      </div>
    </article>
  );
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Suspense fallback={<p className="empty">도서 정보를 불러오는 중...</p>}>
        <BookDetailContent params={params} />
      </Suspense>
    </main>
  );
}
