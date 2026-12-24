import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/lib/site';
import './globals.css';

const font = localFont({
  src: [
    { path: '../fonts/kaisei-opti-latin-400-normal.woff2', weight: '400' },
    { path: '../fonts/kaisei-opti-latin-500-normal.woff2', weight: '500' },
  ],
  variable: '--font',
  display: 'swap',
});

const name = 'Sushi Farm menu, prices and branches in Lebanon';
const description = 'The full Sushi Farm menu with prices, opening hours, and how to call or find us in Hamra, Antelias and Dekwaneh.';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: name,
  description,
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
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
