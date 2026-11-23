'use client';

import { useState } from 'react';

export default function BookCard({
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
      <h3>
        {title}
        {isBest && <span className="best">BEST</span>}
      </h3>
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
      </div>
    </div>
  );
}