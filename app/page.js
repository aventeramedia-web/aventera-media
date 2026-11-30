import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Services from '@/components/Services';
import About from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { homeSchema, site } from '@/lib/site';

export const metadata = pageMetadata({ path: '/', title: site.title, description: site.description });

export default function Home() {
  return (
    <main>
      <JsonLd data={homeSchema} />
      <Header />
      <Hero />
      <Marquee />
      <Services />
      <About />
      <CTA />
      <Footer />
    </main>
  );
}
