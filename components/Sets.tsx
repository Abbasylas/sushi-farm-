import { contents, pieces, price, sets } from '@/lib/menu';
import { Picture } from './Picture';
import { Tray } from './Tray';
import styles from './Sets.module.css';

const SIZES = '(min-width: 1600px) 670px, (min-width: 1184px) 530px, (min-width: 760px) 44vw, 92vw';
// Laid by hand: no two neighbours the same.
const STICKS = ['rest', 'right', 'left', 'rest', 'right', 'left'] as const;

export function Sets() {
  return (
    <section id={sets.id} className={`${styles.sets} wrap`} aria-labelledby={`${sets.id}-title`}>
      <h3 id={`${sets.id}-title`}>{sets.title}</h3>
      <ul>
        {sets.items.map((item, i) => (
          <li key={item.id} id={item.id}>
            <Tray sticks={STICKS[i % STICKS.length]!} sizes={SIZES}>
              <Picture name={item.id} alt={`${item.name}, ${pieces(item.portion ?? '')} on a black board`} sizes={SIZES} />
            </Tray>
            <div className={styles.label}>
              <h4>{item.name}</h4>
              <p className="price">{price(item.priceUsd)}</p>
              {item.portion && <p className={styles.count}>{pieces(item.portion)}</p>}
              {item.description && <p className={styles.about}>{contents(item.description)}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
