import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/lib/site';
import './globals.css';

/** Headings only. Everything a guest reads to order is in the second face. */
const heading = localFont({ src: '../fonts/federo-latin-400-normal.woff2', weight: '400', variable: '--font-heading', display: 'swap' });
const text = localFont({ src: '../fonts/jost-latin-400-normal.woff2', weight: '400', variable: '--font-text', display: 'swap' });

const name = 'Sushi Farm menu page (design concept, not the official site)';
const description = 'A design concept by Abbas Al Shab, not the official Sushi Farm website. The full Sushi Farm menu with prices, opening hours, and how to call or find us in Hamra, Antelias and Dekwaneh.';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: name,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Sushi Farm',
    url: '/',
    title: name,
    description,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Sushi Farm rolls standing in a flooded rice field at dawn, reflected in the still water',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0d120d' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${text.variable}`}>
      <body>
        <p role="note" style={{ margin: 0, padding: '10px 16px', background: '#1b1b1b', color: '#fff', font: '500 14px/1.45 system-ui, sans-serif', textAlign: 'center' }}>
          Design concept by Abbas Al Shab. Not the official Sushi Farm website. Prices, hours and details may be wrong.
        </p>
        {/* The header is placed at the top of this box, so it starts below the notice. */}
        <div style={{ position: 'relative' }}>{children}</div>
      </body>
    </html>
  );
}
