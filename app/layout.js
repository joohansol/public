import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: {
    default: '나의 책장',
    template: '%s | 나의 책장',
  },
  description: 'Next.js App Router 기반 14주차 완성 나의 책장 프로젝트',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
