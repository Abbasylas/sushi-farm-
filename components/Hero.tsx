import { branches, business } from '@/lib/business';
import { formatHours } from '@/lib/hours';
import { picture, srcSet } from '@/lib/pictures';
import { Status } from './Status';
import scene from '@/lib/scene.json';
import { Water } from './Water';
import styles from './Hero.module.css';

const TALL = '(max-aspect-ratio: 4/5)';

export function Hero() {
  const hours = branches.map(({ name, opens, closes }) => ({ name, opens, closes }));
  const wide = picture('field-wide');
  const tall = picture('field-tall');
  return (
    <section className={styles.hero} id="top">
      <div className={styles.scene}>
        <picture>
          <source
            media={TALL}
            type="image/avif"
            srcSet={srcSet('field-tall', 'avif')}
            sizes="100vw"
            width={tall.width}
            height={tall.height}
          />
          <source
            media={TALL}
            type="image/webp"
            srcSet={srcSet('field-tall', 'webp')}
            sizes="100vw"
            width={tall.width}
            height={tall.height}
          />
          <source type="image/avif" srcSet={srcSet('field-wide', 'avif')} sizes="100vw" />
          <img
            src={`/img/field-wide-${wide.widths.at(-1)}.webp`}
            srcSet={srcSet('field-wide', 'webp')}
            sizes="100vw"
            width={wide.width}
            height={wide.height}
            alt="Sushi rolls standing in a flooded rice field at dawn, reflected in the still water"
            fetchPriority="high"
          />
        </picture>
        <Water horizon={scene.horizon} hold={{ wide: '/img/hold-wide.webp', tall: '/img/hold-tall.webp' }} />
        <div className={styles.night} aria-hidden="true" />
      </div>
      <div className={`${styles.text} wrap`}>
        <div>
          <h1>Pick your sushi</h1>
          <Status branches={hours} timezone={business.timezone} fallback={`Open ${formatHours(branches[0]!)}`} />
        </div>
        <div className={styles.actions}>
          <a className="button" href="#menu">
            See the menu
          </a>
          <a className="button outline" href="#branches">
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
