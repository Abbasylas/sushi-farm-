import { carte, fullName, pieces, price, sharedPortion } from '@/lib/menu';
import { hasPicture } from '@/lib/pictures';
import { Counter, type Course } from './Counter';

/** Everything served one dish at a time, prepared for the counter. */
export function Carte() {
  const courses: Course[] = carte.map((section) => {
    const shared = sharedPortion(section.items);
    return {
      id: section.id,
      title: section.title,
      note: shared && `${pieces(shared)} each`,
      dishes: section.items.map((item) => ({
        id: item.id,
        name: item.name,
        price: price(item.priceUsd),
        portion: item.portion && !shared ? pieces(item.portion) : null,
        about: item.description,
        alt: fullName(section.title, item.name),
        photo: hasPicture(item.id),
      })),
    };
  });
  return <Counter courses={courses} />;
}
