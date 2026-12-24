'use client';

import { useEffect, useRef } from 'react';
import styles from './CallMenu.module.css';

export type Phone = { e164: string; display: string; label: string };

/** Two numbers serve three branches, so "Call" asks which one. Works without JavaScript. */
export function CallMenu({ phones, plain = false }: { phones: Phone[]; plain?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const onPointer = (event: PointerEvent) => {
      if (!menu.contains(event.target as Node)) menu.open = false;
    };
    const onFocus = (event: FocusEvent) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget as Node)) menu.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    menu.addEventListener('focusout', onFocus);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
      menu.removeEventListener('focusout', onFocus);
    };
  }, []);

  return (
    <details ref={ref} className={styles.call}>
      <summary className={plain ? styles.plain : 'button outline'}>Call</summary>
      <ul className={styles.numbers}>
        {phones.map((phone) => (
          <li key={phone.e164}>
            <a href={`tel:${phone.e164}`}>
              <span>{phone.label}</span>
              <b>{phone.display}</b>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
