import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema, site } from '@/lib/site';

const path = '/contact';
const description =
  'Contact Aventera Media about a launch video or podcast. Book a 30-minute call, send us a message or email contact@aventeramedia.in.';

export const metadata = pageMetadata({ path, title: 'Contact Us | Aventera Media', description });

const card = 'rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black';
const calendly = 'https://calendly.com/aventeramedia';

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Contact Aventera Media', type: 'ContactPage' })} />
      <Header />
      <PageHero
        eyebrow="Get in touch"
        title="Let’s make something worth watching"
        intro="Launch videos and podcasting for startups, founders and VCs. Pick a time that suits you, or tell us about your project below."
      >
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#book"
            className="rounded-full bg-gradient-to-br from-redBright to-wine px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-transform hover:scale-[1.03]"
          >
            Book a call
          </a>
          <a
            href="#message"
            className="rounded-full border border-paper/20 px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-colors hover:border-paper/60"
          >
            Send a message
          </a>
        </div>
      </PageHero>

      <section id="book" className="scroll-mt-20 bg-black pb-20 md:pb-28">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <h2 className="mb-6 text-center text-2xl font-heading font-normal tracking-[-0.025em] text-paper md:text-3xl">
            Book a 30-minute call
          </h2>
          <div className={`${card} overflow-hidden`}>
            <iframe
              src={`${calendly}?hide_gdpr_banner=1&background_color=0e0e0e&text_color=fbfaf7&primary_color=ff4141`}
              title="Book a call with Aventera Media"
              loading="lazy"
              className="h-[700px] w-full bg-black"
            />
          </div>
          <p className="mt-4 text-center text-sm text-paper/50">
            Calendar not loading?{' '}
            <a href={calendly} target="_blank" rel="noopener noreferrer" className="text-paper underline underline-offset-4">
              Open it on Calendly
            </a>
          </p>
        </div>
      </section>

      <section id="message" className="scroll-mt-20 bg-gradient-to-b from-black to-charcoal pb-24 md:pb-32">
        <div className="mx-auto max-w-2xl px-6 md:px-10">
          <div className={`${card} p-6 md:p-10`}>
            <h2 className="text-center text-2xl font-heading font-normal tracking-[-0.025em] text-paper md:text-3xl">
              Send us a message
            </h2>
            <p className="mb-8 mt-2 text-center text-[15px] text-paper/60">
              Or email us directly at{' '}
              <a href={`mailto:${site.email}`} className="text-paper underline underline-offset-4">
                {site.email}
              </a>
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
