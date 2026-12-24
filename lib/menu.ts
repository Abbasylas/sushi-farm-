import data from '@/data/menu.json';

export type Item = {
  id: string;
  name: string;
  portion: string | null;
  priceUsd: number;
  description: string | null;
};
export type Section = { id: string; title: string; items: Item[] };

export const capturedOn: string = data.capturedOn;
export const sections: Section[] = data.sections;

/** The boards, then everything served one dish at a time, then drinks. */
export const sets = sections.find((section) => section.title === 'Sets')!;
export const drinks = sections.find((section) => section.title === 'Drinks')!;
export const carte: Section[] = sections
  .filter((section) => section !== sets && section !== drinks)
  // A stable sort: the source splits uramaki into four groups, price joins them.
  .map((section) =>
    section.title === 'Uramaki' ? { ...section, items: [...section.items].sort((x, y) => x.priceUsd - y.priceUsd) } : section,
  );

/** When every item comes in the same count, it is said once beside the heading. */
export function sharedPortion(items: Item[]): string | null {
  const first = items[0]?.portion ?? null;
  return items.length > 1 && items.every((item) => item.portion === first) ? first : null;
}

export const price = (usd: number) => `$${Number.isInteger(usd) ? usd : usd.toFixed(2)}`;
export const pieces = (portion: string) => portion.replace(/\bpcs\b/, 'pieces');

/** Keeps each count on the same line as its dish: "Nigiri crab 1". */
export const contents = (description: string) => description.replace(/ (\d+)(?=,|$)/g, '\u00a0$1');

const NOUNS: Record<string, string> = {
  Salads: 'salad',
  Burrito: 'burrito',
  Noodles: 'noodles',
  Futomaki: 'futomaki',
  Uramaki: 'uramaki roll',
  Sashimi: 'sashimi',
  Nigiri: 'nigiri',
  Hosomaki: 'hosomaki',
};
/** "Crab" alone is ambiguous away from its heading, so alt text says "Crab burrito". */
export function fullName(section: string, name: string): string {
  const noun = NOUNS[section];
  return !noun || name.toLowerCase().includes(noun) ? name : `${name} ${noun}`;
}
