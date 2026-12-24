import type { ReactNode } from 'react';
import { Picture } from './Picture';
import styles from './Tray.module.css';

type Props = {
  children: ReactNode;
  /** Where the chopsticks lie: on their rest below the tray, or across a corner of it. */
  sticks: 'rest' | 'right' | 'left';
  sizes: string;
  className?: string;
};

/** A lacquer serving tray, black outside and red within, holding whatever is passed to it. */
export function Tray({ children, sticks, sizes, className = '' }: Props) {
  return (
    <div className={`${styles.tray} ${className}`} data-sticks={sticks}>
      <div className={styles.well}>{children}</div>
      <Picture name="tray" alt="" sizes={sizes} className={styles.rim} />
      <Picture name={sticks === 'rest' ? 'sticks-rest' : 'sticks'} alt="" sizes={sizes} className={styles.sticks} />
    </div>
  );
}
