import { Branches } from '@/components/Branches';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { LogoParts } from '@/components/Logo';
import { Menu } from '@/components/Menu';
import { site } from '@/lib/site';
import { structuredData } from '@/lib/structured-data';

export default function Page() {
  return (
    <>
      <LogoParts />
      <a className="button skip" href="#menu">
        Skip to the menu
      </a>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Branches />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(site)).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
