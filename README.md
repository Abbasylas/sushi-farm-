# Sushi Farm menu site

One page: a flooded rice field at dawn with the restaurant's own sushi standing in it, live open or closed status, the full menu with prices, and three branches. Next.js (App Router), TypeScript, plain CSS, exported as static files.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished site to /out
npm run preview    # serves /out
npm test           # opening-hours logic
```

Node 22.18 or newer. The prepared pictures are in `public/img`. A build only makes one again when its source in `images/` changes.

## Publishing

**Vercel:** import the repository and deploy. There is nothing to configure: the public address is picked up by itself.

**Any other static host:** build with the real address, because sharing links and the sitemap depend on it, then upload `/out`.

```
NEXT_PUBLIC_SITE_URL=https://example.com npm run build
```

On Windows PowerShell: `$env:NEXT_PUBLIC_SITE_URL="https://example.com"; npm run build`

### To confirm with the restaurant first

- **Map pins.** No Sushi Farm listing was found on Google Maps, so `mapsUrl` is empty for all three branches. Until each one is filled in, that button opens the neighbourhood on the map and says "See the area on the map".
- **Hours.** 1:00 PM to 11:45 PM comes from the Instagram bio. The online menu says otherwise, and some 2026 posts gave Antelias an 11:00 PM close.
- **WhatsApp.** The number comes from the online menu. Instagram lists a different one.
- **Offers.** Seven were found on Instagram. All are off until the restaurant says which still run.
- **Photos.** Shrimpy, Octopus & S and the veggie noodles have no usable photo, so they are listed without one.
- **Prices.** Taken from the online menu on 23 December 2026.

## The idea

Sushi starts as rice, and rice grows in still water. So the farm is a rice field, and everything on the page sits on the same dark, still surface.

- **The hero** is a 3D scene made for this site. The sushi in it is cut from the restaurant's own photos.
- **The opening** is daybreak: the field is there first, then the light. One drop falls as it ends, and touching the water sends out ripples (`lib/water.ts`).
- **The trays** are lacquer, black outside and red within, with chopsticks. Each set has its own. The other dishes share one, which serves whichever dish the reader reaches, points at, tabs to or taps (`components/Counter.tsx`).
- **Colour** comes from the scene: night water, wet rice, field mist, and the gold line on the tray.
- **Type** is two faces. Headings are Federo, redrawn from a German sans of 1909 that still shows the pen. Dishes, prices and buttons are Jost, an open version of Futura, the family many restaurants and sushi chains use.

Nothing moves for people who ask for reduced motion.

## Changing content

| To change | Edit |
|---|---|
| Prices, names, ingredients | `data/menu.json` |
| Phones, hours, links | `data/business.json` |
| Map pins | `mapsUrl` in `data/business.json`. The button then says "Get directions" |
| Offers | Set `publish` to `true` in `data/offers.json` |
| A dish photo | Replace `images/dishes/<id>.webp`, 3:2, at least 1200 px wide, dark background |

The original camera files of the menu photos would sharpen the whole menu. The ones here come from the online menu, at 590 px wide.

The status line and structured data assume the same hours every day of the week.

Every build ends with a check that all names, prices and descriptions on the page match `menu.json`. If one differs, the build fails.

Both fonts are under the SIL Open Font License (see `fonts/`).
