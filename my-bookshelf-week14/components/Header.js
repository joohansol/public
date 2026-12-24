import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand">
          📚 나의 책장
        </Link>
        <nav className="nav">
          <Link href="/" className="nav-link">
            홈
          </Link>
          <Link href="/about" className="nav-link">
            소개
          </Link>
          <Link href="/api/books" className="nav-link" target="_blank">
            API
          </Link>
        </nav>
      </div>
    </header>
  );
}
