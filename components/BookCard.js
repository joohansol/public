'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function BookCard({
  id,
  title,
  author,
  rating = 0,
  isRead = false,
  isBest = false,
}) {
  const [read, setRead] = useState(isRead);
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  function handleToggleRead() {
    setRead((prev) => !prev);
  }

  return (
    <div className="book-card">
      <Link href={`/books/${id}`} className="book-link">
        <h3>
          {title}
          {isBest && <span className="best">BEST</span>}
        </h3>
      </Link>
      <p className="author">{author}</p>
      <p className="stars">{stars}</p>
      <div className="card-actions">
        <button
          type="button"
          className={read ? 'status-btn done' : 'status-btn reading'}
          onClick={handleToggleRead}
        >
          {read ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        <Link href={`/books/${id}`} className="detail-link">
          상세보기 →
        </Link>
      </div>
    </div>
  );
}
