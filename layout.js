import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: {
    default: '루나 카페 | Luna Cafe',
    template: '%s | 루나 카페',
  },
  description: 'Next.js 14주차 실습으로 제작한 루나 카페 메뉴 안내 사이트입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
