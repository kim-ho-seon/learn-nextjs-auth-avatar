import { Noto_Sans_KR } from 'next/font/google';
import Nav from '@/components/Nav';
import './globals.css';
import styles from './layout.module.css';

const notoSansKR = Noto_Sans_KR({
  preload: false,
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'avatr',
  description: 'avatr',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className={`${styles.container} ${notoSansKR.className}`}>
        <Nav />
        <main className={styles.main}>{children}</main>
      </body>
    </html>
  );
}
