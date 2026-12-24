import { phones } from '@/lib/business';
import { CallMenu } from './CallMenu';
import { Logo } from './Logo';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.inner} wrap`}>
        <a href="#top" className={styles.home}>
          <Logo className={styles.logo} />
        </a>
        <a href="#menu" className={`${styles.link} ${styles.wide}`}>
          Menu
        </a>
        <a href="#branches" className={styles.link}>
          Branches
        </a>
        <CallMenu phones={phones} />
      </div>
    </header>
  );
}
