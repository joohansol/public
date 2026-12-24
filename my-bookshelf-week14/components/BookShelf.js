'use client';

import { useState } from 'react';
import BookCard from '@/components/BookCard';

const genres = [
  { key: 'all', label: '전체' },
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

export default function BookShelf({ books }) {
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');

  const trimmedKeyword = keyword.trim().toLowerCase();

  // 파생 데이터: genre → keyword 순서로 필터링
  const filteredBooks = books
    .filter((book) => genre === 'all' || book.genre === genre)
    .filter((book) => book.title.toLowerCase().includes(trimmedKeyword));

  return (
    <section className="bookshelf">
      <input
        className="search"
        type="text"
        placeholder="책 제목을 입력하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="tabs">
        {genres.map((g) => (
          <button
            key={g.key}
            type="button"
            className={genre === g.key ? 'tab active' : 'tab'}
            onClick={() => setGenre(g.key)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <p className="result-count">검색 결과 {filteredBooks.length}권</p>

      {filteredBooks.length === 0 ? (
        <p className="empty">조건에 맞는 책이 없습니다.</p>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}
    </section>
  );
}