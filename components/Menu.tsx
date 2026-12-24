import { offers, phones } from '@/lib/business';
import { carte, drinks, price, sets } from '@/lib/menu';
import { Carte } from './Carte';
import { MenuNav } from './MenuNav';
import { Sets } from './Sets';
import styles from './Menu.module.css';

export function Menu() {
  return (
    <section id="menu" aria-labelledby="menu-title">
      <h2 id="menu-title" className="hidden">
        Menu
      </h2>
      <MenuNav
        links={[...[sets, ...carte, drinks].map(({ id, title }) => ({ id, title })), { id: 'branches', title: 'Branches' }]}
        phones={phones}
      />
      {offers.map((offer) => (
        <p key={offer.title} className={`${styles.offer} wrap`}>
          {offer.title}
          {offer.priceUsd !== null && `, ${price(offer.priceUsd)}`}
        </p>
      ))}
      <Sets />
      <Carte />
      <section id={drinks.id} className={`${styles.drinks} wrap`} aria-labelledby={`${drinks.id}-title`}>
        <h3 id={`${drinks.id}-title`}>{drinks.title}</h3>
        <ul>
          {drinks.items.map((item) => (
            <li key={item.id} id={item.id}>
              <h4>{item.name}</h4>
              <p className="price">{price(item.priceUsd)}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
