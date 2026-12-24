import images from '@/lib/images.json';

type Prepared = { width: number; height: number; widths: number[] };
const prepared: Record<string, Prepared> = images;

export const hasPicture = (name: string) => name in prepared;

export function picture(name: string): Prepared {
  const found = prepared[name];
  if (!found) throw new Error(`No prepared picture for "${name}"`);
  return found;
}

export const srcSet = (name: string, type: 'avif' | 'webp') =>
  picture(name)
    .widths.map((w) => `/img/${name}-${w}.${type} ${w}w`)
    .join(', ');
