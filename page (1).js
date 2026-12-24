import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMenuById, getMenus } from '@/data/menus';

export async function generateStaticParams() {
  const menus = await getMenus();
  return menus.map((menu) => ({ id: menu.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const menu = await getMenuById(id);

  if (!menu) {
    return { title: '메뉴를 찾을 수 없음' };
  }

  return {
    title: menu.name,
    description: menu.description,
  };
}

export default async function MenuDetailPage({ params }) {
  const { id } = await params;
  const menu = await getMenuById(id);

  if (!menu) {
    notFound();
  }

  return (
    <article className="detail-card">
      <span className="menu-category">{menu.category}</span>
      <h1 className="title">{menu.name}</h1>
      <p style={{ marginTop: '1rem', fontSize: '1.05rem' }}>{menu.description}</p>
      <p className="menu-price" style={{ fontSize: '1.4rem', marginTop: '1.5rem' }}>
        가격: {menu.price.toLocaleString()}원
      </p>
      <Link href="/" className="btn">
        ← 메뉴 목록으로 돌아가기
      </Link>
    </article>
  );
}
