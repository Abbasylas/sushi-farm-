// Reads the supplied logo at build time, so its shapes are never redrawn by hand.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const svg = readFileSync(join(process.cwd(), 'images/brand/logo-white.svg'), 'utf8');

function path(id: string): string {
  const tag = svg.match(new RegExp(`<path id="${id}"[^>]*>`))?.[0];
  const d = tag?.match(/ d="([^"]+)"/)?.[1];
  if (!d) throw new Error(`Logo part "${id}" is missing from logo-white.svg`);
  // One decimal is finer than any size the logo is shown at, and halves its weight.
  return d.replace(/-?\d+\.\d+/g, (n) => String(Number(Number(n).toFixed(1))));
}

export const logo = {
  letters: path('letters'),
  stripes: [path('stripe-1'), path('stripe-2'), path('stripe-3')] as const,
  dot: path('dot'),
  tagline: path('tagline'),
};
