import { logo } from '@/lib/logo';

/** The logo's shapes, defined once and reused by the header and footer. */
export function LogoParts() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <path id="logo-letters" fillRule="evenodd" d={logo.letters} />
        <g id="logo-nigiri">
          {logo.stripes.map((d) => (
            <path key={d.slice(0, 24)} d={d} />
          ))}
        </g>
        <path id="logo-dot" d={logo.dot} />
        <path id="logo-tagline" fillRule="evenodd" d={logo.tagline} />
      </defs>
    </svg>
  );
}

export function Logo({ tagline = false, className }: { tagline?: boolean; className?: string }) {
  return (
    <svg viewBox={tagline ? '4 6 400 114' : '4 6 400 68'} className={className} role="img" aria-label="Sushi Farm">
      <use href="#logo-letters" fill="var(--rice)" />
      <use href="#logo-nigiri" fill="var(--salmon)" />
      <use href="#logo-dot" fill="var(--salmon)" />
      {tagline && <use href="#logo-tagline" fill="var(--rice)" />}
    </svg>
  );
}
