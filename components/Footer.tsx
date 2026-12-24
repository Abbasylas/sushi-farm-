import { business } from '@/lib/business';
import { capturedOn } from '@/lib/menu';
import { Logo } from './Logo';
import styles from './Footer.module.css';

const LINKS = [
  ['Instagram', business.links.instagram],
  ['Facebook', business.links.facebook],
  ['TikTok', business.links.tiktok],
  ['WhatsApp', business.whatsapp],
] as const;

export function Footer() {
  const date = new Date(`${capturedOn}T12:00:00Z`).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  return (
    <footer className="wrap">
      <div className={styles.inner}>
        <Logo tagline className={styles.logo} />
        <ul>
          {LINKS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p>Prices in US dollars, as of {date}.</p>
      </div>
    </footer>
  );
}
