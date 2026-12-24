import Link from 'next/link';

export const metadata = {
  title: '소개',
  description: '나의 책장 프로젝트 소개 및 14주차 적용 기능 안내',
};

export default function AboutPage() {
  return (
    <main>
      <h1>📖 나의 책장 소개</h1>
      <div className="detail-card">
        <p className="detail-desc">
          이 프로젝트는 React 및 Next.js 14주차 강의 요구사항을 모두 반영해 완성한
          <strong> 나의 책장(my-bookshelf)</strong> 앱입니다.
        </p>
        <ul className="feature-list">
          <li>공통 헤더(Header) 및 App Router 정적·동적 라우팅</li>
          <li>도서 상세 페이지(/books/[id]) 및 Suspense · notFound 처리</li>
          <li>Route Handler API(/api/books) 및 비동기 데이터 조회</li>
          <li>로딩(loading.js), 에러(error.js), 404(not-found.js) UI</li>
          <li>페이지별 메타데이터(metadata / generateMetadata) 및 캐시 설정</li>
        </ul>
        <div className="card-actions" style={{ marginTop: '20px' }}>
          <Link href="/" className="back-link">
            ← 책장으로 돌아가기
          </Link>
        </div>
      </div>
    </main>
  );
}
