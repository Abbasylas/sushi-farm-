import { branches } from '@/lib/business';
import { formatHours } from '@/lib/hours';
import { Picture } from './Picture';
import styles from './Branches.module.css';

export function Branches() {
  return (
    <section className={styles.branches} id="branches" aria-labelledby="branches-title">
      <div className={styles.scene}>
        <Picture name="field-end" alt="" sizes="(max-width: 700px) 200vw, 100vw" />
      </div>
      <div className={`${styles.text} wrap`}>
        <h2 id="branches-title">Three branches</h2>
        <ul>
          {branches.map((branch) => (
            <li key={branch.id}>
              <h3>{branch.name}</h3>
              <p>
                {formatHours(branch)}
                <br />
                {branch.phoneDisplay}
              </p>
              <div className={styles.actions}>
                <a className="button" href={`tel:${branch.phoneE164}`}>
                  Call<span className="hidden"> {branch.name}</span>
                </a>
                {/* No verified pin yet: point to the area, never to a search for the restaurant's name. */}
                <a className="button outline" href={branch.mapsUrl ?? branch.areaMapsUrl} target="_blank" rel="noopener">
                  {branch.mapsUrl ? 'Get directions' : 'See the area on the map'}
                  <span className="hidden"> for {branch.name}, opens in a new tab</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
