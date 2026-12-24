import type { Metadata } from 'next';
import { Logo, LogoParts } from '@/components/Logo';
import { Tray } from '@/components/Tray';
import styles from './not-found.module.css';

export const metadata: Metadata = { title: 'Page not found, Sushi Farm' };

export default function NotFound() {
  return (
    <main className={`${styles.page} wrap`}>
      <LogoParts />
      <a href="/" className={styles.home}>
        <Logo className={styles.logo} />
      </a>
      <Tray sticks="rest" sizes="(min-width: 560px) 480px, 92vw" className={styles.tray}>
        <div className={styles.words}>
          <h1>This tray is empty</h1>
          <p>There is no page at this address.</p>
        </div>
      </Tray>
      <a href="/#menu" className="button">
        See the menu
      </a>
    </main>
  );
}
