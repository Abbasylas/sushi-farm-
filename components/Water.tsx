'use client';

import { useEffect, useRef } from 'react';
import { makeWater, type Water as Surface } from '@/lib/water';
import styles from './Hero.module.css';

type Props = { horizon: { wide: number; tall: number }; hold: { wide: string; tall: string } };

/** Touch the water and it answers. One drop falls by itself as the opening ends. */
export function Water({ horizon, hold }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const scene = canvas?.parentElement;
    const img = scene?.querySelector('img');
    const hero = scene?.parentElement;
    if (!canvas || !img || !hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let surface: Surface | null = null;
    let gone = false;
    let moved = { x: 0, y: 0 };

    const start = async () => {
      await img.decode().catch(() => {});
      const shape = img.currentSrc.includes('tall') ? 'tall' : 'wide';
      surface = await makeWater(canvas, img, hold[shape], horizon[shape]).catch(() => null);
      if (gone) surface?.stop();
      else if (window.scrollY < 200) surface?.drop(canvas.clientWidth * 0.46, canvas.clientHeight * 0.84, 0.8);
    };
    const drop = (event: PointerEvent, strength: number) => {
      const box = canvas.getBoundingClientRect();
      surface?.drop(event.clientX - box.left, event.clientY - box.top, strength);
    };
    const onDown = (event: PointerEvent) => {
      if (!(event.target as Element).closest('a, button, summary')) drop(event, 1);
    };
    // A mouse drawn across the surface leaves a faint wake.
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || Math.hypot(event.clientX - moved.x, event.clientY - moved.y) < 90) return;
      moved = { x: event.clientX, y: event.clientY };
      drop(event, 0.35);
    };

    const timer = setTimeout(start, 2300);
    hero.addEventListener('pointerdown', onDown);
    hero.addEventListener('pointermove', onMove);
    return () => {
      gone = true;
      clearTimeout(timer);
      surface?.stop();
      hero.removeEventListener('pointerdown', onDown);
      hero.removeEventListener('pointermove', onMove);
    };
  }, [horizon, hold]);

  return <canvas ref={ref} className={styles.water} aria-hidden="true" />;
}
