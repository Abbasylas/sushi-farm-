'use client';

import { useEffect, useRef, useState } from 'react';
import { CallMenu, type Phone } from './CallMenu';
import styles from './MenuNav.module.css';

type Props = { links: { id: string; title: string }[]; phones: Phone[] };

export function MenuNav({ links, phones }: Props) {
  const [current, setCurrent] = useState(links[0]?.id);
  const nav = useRef<HTMLElement>(null);

  // The current section is the last one to have reached the spot its own link scrolls it to.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let found = links[0]?.id;
      for (const { id } of links) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        if (top - parseFloat(getComputedStyle(section).scrollMarginTop) <= 48 || (atEnd && top < window.innerHeight / 2)) found = id;
      }
      setCurrent(found);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [links]);

  // Keep the marked name in view on phones, without moving the page itself.
  useEffect(() => {
    const list = nav.current?.querySelector('ul');
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && link) list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
  }, [current]);

  return (
    <nav ref={nav} className={styles.nav} aria-label="Menu sections">
      <div className={`${styles.inner} wrap`}>
        <ul>
          {links.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={id === current ? 'true' : undefined}>
                {title}
              </a>
            </li>
          ))}
        </ul>
        <CallMenu phones={phones} plain />
      </div>
    </nav>
  );
}
