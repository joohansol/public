import Link from 'next/link';

export const metadata = {
  title: '카페 소개',
  description: '루나 카페의 철학과 영업시간을 안내합니다.',
};

export default function AboutPage() {
  return (
    <section className="detail-card">
      <h1 className="title">루나 카페 소개</h1>
      <p style={{ marginTop: '1rem' }}>
        루나 카페(Luna Cafe)는 달빛처럼 편안하고 따뜻한 휴식을 제공하는 스페셜티 커피 전문점입니다.
      </p>
      <div style={{ marginTop: '1.5rem' }}>
        <h3>영업 안내</h3>
        <ul style={{ marginLeft: '1.2rem', marginTop: '0.5rem' }}>
          <li>평일: 08:00 ~ 22:00</li>
          <li>주말 및 공휴일: 09:00 ~ 22:00</li>
          <li>위치: 서울특별시 마포구 연남동</li>
        </ul>
      </div>
      <Link href="/" className="btn">
        메뉴 보러 가기
      </Link>
    </section>
  );
}
