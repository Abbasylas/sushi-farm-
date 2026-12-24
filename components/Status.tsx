'use client';

import { useEffect, useState } from 'react';
import { restaurantStatus, type Hours, type Status as Line } from '@/lib/hours';
import styles from './Status.module.css';

type Props = { branches: (Hours & { name: string })[]; timezone: string; fallback: string };

/** The static page shows the hours; the live line replaces them once the clock is known. */
export function Status({ branches, timezone, fallback }: Props) {
  const [line, setLine] = useState<Line | null>(null);

  useEffect(() => {
    const update = () => setLine(restaurantStatus(branches, new Date(), timezone));
    update();
    const timer = setInterval(update, 20_000);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [branches, timezone]);

  return (
    <p className={styles.status}>
      {line?.open && <span className={styles.dot} aria-hidden="true" />}
      {line ? line.text : fallback}
    </p>
  );
}
