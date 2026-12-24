import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <div className="detail-card" style={{ textAlign: 'center' }}>
        <h2>페이지를 찾을 수 없습니다.</h2>
        <p className="author">요청하신 도서 또는 페이지가 존재하지 않습니다.</p>
        <Link href="/" className="back-link" style={{ display: 'inline-block', marginTop: '12px' }}>
          ← 홈으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
