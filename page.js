import Link from 'next/link';
import { getMenus } from '@/data/menus';

export default async function HomePage() {
  const menus = await getMenus();

  return (
    <section>
      <h1 className="title">오늘의 메뉴</h1>
      <p className="subtitle">신선한 원두와 매일 구운 디저트를 만나보세요.</p>

      <div className="menu-grid">
        {menus.map((menu) => (
          <Link key={menu.id} href={`/menu/${menu.id}`} className="menu-card">
            <div>
              <span className="menu-category">{menu.category}</span>
              <h2 className="menu-name">{menu.name}</h2>
              <p>{menu.description}</p>
            </div>
            <p className="menu-price">{menu.price.toLocaleString()}원</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
