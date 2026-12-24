import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="status-box">
      <h2>404 - 페이지를 찾을 수 없습니다</h2>
      <p style={{ marginTop: '0.5rem' }}>요청하신 메뉴나 페이지가 존재하지 않습니다.</p>
      <Link href="/" className="btn">
        홈으로 돌아가기
      </Link>
    </div>
  );
}
