'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Picture } from './Picture';
import { Tray } from './Tray';
import styles from './Counter.module.css';

type Dish = { id: string; name: string; price: string; portion: string | null; about: string | null; alt: string; photo: boolean };
export type Course = { id: string; title: string; note: string | null; dishes: Dish[] };

const SIZES = '(min-width: 1600px) 760px, (min-width: 1184px) 610px, (min-width: 900px) 52vw, 92vw';

/**
 * One tray, many dishes. The tray stays in view while the list moves past it, and
 * serves whichever dish the reader has reached, points at, tabs to or taps.
 */
export function Counter({ courses }: { courses: Course[] }) {
  const dishes = useMemo(() => courses.flatMap((course) => course.dishes), [courses]);
  const [{ now, before }, setServed] = useState({ now: 0, before: 0 });
  const list = useRef<HTMLDivElement>(null);
  const chosenAt = useRef<number | null>(null);

  const serve = (index: number) => setServed((last) => (last.now === index ? last : { now: index, before: last.now }));
  const choose = (index: number) => {
    chosenAt.current = window.scrollY;
    serve(index);
  };

  useEffect(() => {
    const rows = [...(list.current?.querySelectorAll('li') ?? [])];
    let frame = 0;
    const measure = () => {
      frame = 0;
      // A dish someone chose stays until they scroll on.
      if (chosenAt.current !== null && Math.abs(window.scrollY - chosenAt.current) < 60) return;
      chosenAt.current = null;
      const start = parseFloat(getComputedStyle(rows[0]!).scrollMarginTop);
      const line = start + (window.innerHeight - start) * 0.3;
      let reached = 0;
      rows.forEach((row, i) => {
        if (row.getBoundingClientRect().top <= line) reached = i;
      });
      serve(reached);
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
  }, []);

  // The dish on show, the one leaving, and its neighbours, loaded ahead.
  const near = [...new Set([before, now - 1, now, now + 1, now + 2])].filter((i) => dishes[i]?.photo).sort((a, b) => a - b);
  let index = -1;

  return (
    <div className={`${styles.counter} wrap`}>
      <div className={styles.stage}>
        <Tray sticks="rest" sizes={SIZES} className={styles.tray}>
          {near.map((i) => (
            <div key={dishes[i]!.id} className={styles.dish} data-on={i === now || undefined} aria-hidden={i !== now}>
              <Picture name={dishes[i]!.id} alt={dishes[i]!.alt} sizes={SIZES} />
            </div>
          ))}
          {!dishes[now]!.photo && <p className={styles.empty}>No photo of this one yet</p>}
        </Tray>
      </div>

      <div ref={list} className={styles.list}>
        {courses.map((course) => (
          <section key={course.id} id={course.id} aria-labelledby={`${course.id}-title`}>
            <div className={styles.title}>
              <h3 id={`${course.id}-title`}>{course.title}</h3>
              {course.note && <p>{course.note}</p>}
            </div>
            <ul>
              {course.dishes.map((dish) => {
                index++;
                const i = index;
                return (
                  <li
                    key={dish.id}
                    id={dish.id}
                    data-on={i === now || undefined}
                    onClick={() => choose(i)}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && choose(i)}
                  >
                    <h4>
                      <button
                        type="button"
                        aria-pressed={i === now}
                        onFocus={(event) => event.target.matches(':focus-visible') && choose(i)}
                      >
                        {dish.name}
                      </button>
                    </h4>
                    <p className="price">{dish.price}</p>
                    {dish.portion && <p className={styles.about}>{dish.portion}</p>}
                    {dish.about && <p className={styles.about}>{dish.about}</p>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
