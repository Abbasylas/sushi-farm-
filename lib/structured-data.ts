import { branches, business } from '@/lib/business';
import { fullName, sections } from '@/lib/menu';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function structuredData(site: string) {
  const menuId = `${site}/#menu`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...branches.map((branch) => ({
        '@type': 'Restaurant',
        '@id': `${site}/#${branch.id}`,
        name: `${business.name}, ${branch.name}`,
        slogan: business.tagline,
        url: site,
        image: `${site}/og.jpg`,
        servesCuisine: 'Sushi',
        telephone: branch.phoneE164,
        currenciesAccepted: 'USD',
        address: { '@type': 'PostalAddress', addressLocality: branch.name, addressCountry: 'LB' },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: DAYS,
          opens: branch.opens,
          closes: branch.closes,
        },
        ...(branch.mapsUrl ? { hasMap: branch.mapsUrl } : {}),
        sameAs: [business.links.instagram, business.links.facebook, business.links.tiktok],
        hasMenu: { '@id': menuId },
      })),
      {
        '@type': 'Menu',
        '@id': menuId,
        name: `${business.name} menu`,
        inLanguage: 'en',
        hasMenuSection: sections.map((section) => ({
          '@type': 'MenuSection',
          name: section.title,
          hasMenuItem: section.items.map((item) => ({
            '@type': 'MenuItem',
            name: fullName(section.title, item.name),
            ...(item.description ? { description: item.description } : {}),
            offers: { '@type': 'Offer', price: item.priceUsd.toFixed(2), priceCurrency: 'USD' },
          })),
        })),
      },
    ],
  };
}
