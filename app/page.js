import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import AskAI from '@/components/AskAI';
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
      <Services />
      <section className="bg-gradient-to-b from-charcoal to-black py-20 text-center md:py-24">
        <h2 className="px-6 text-3xl font-heading font-normal tracking-[-0.025em] text-paper md:text-4xl">
          Don’t take our word for it<span className="text-redBright">.</span>
        </h2>
        <AskAI label="Ask your favourite AI about Aventera Media" className="mt-4" />
      </section>
      <CTA />
      <Footer />
    </main>
  );
}
