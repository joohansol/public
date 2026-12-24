import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo">
        ☕ 루나 카페 (Luna Cafe)
      </Link>
      <nav className="nav">
        <Link href="/">메뉴</Link>
        <Link href="/about">카페 소개</Link>
      </nav>
    </header>
  );
}
