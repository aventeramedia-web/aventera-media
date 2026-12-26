import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import GlassCard from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { calendly, heading, outlineButton, primaryButton } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema, site } from '@/lib/site';

const path = '/contact';
const description =
  'Contact Aventera Media about a launch video or podcast. Book a 30-minute call, send us a message or email contact@aventeramedia.in.';

export const metadata = pageMetadata({ path, title: 'Contact Us | Aventera Media', description });

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Contact Aventera Media', type: 'ContactPage' })} />
      <Header />
      <PageHero
        title="Let’s make something worth watching"
        intro="Launch videos and podcasting for startups, founders and VCs. Pick a time that suits you, or tell us about your project below."
        photo={{ src: '/hero/city-night-poster.jpg', alt: 'A city skyline at night', position: 'object-center' }}
        overlap="md:mt-[max(-36vw,-520px)]"
        actions={
          <>
            <a href="#book" className={primaryButton}>
              Book a call
            </a>
            <a href="#message" className={outlineButton}>
              Send a message
            </a>
          </>
        }
      >
        <GlassCard
          id="book"
          title={<h2>Book a 30-minute call</h2>}
          note={
            <a href={calendly} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
              Open Calendly <span aria-hidden="true">↗</span>
            </a>
          }
        >
          <iframe
            src={`${calendly}/30min?hide_gdpr_banner=1&background_color=0e0e0e&text_color=fbfaf7&primary_color=ff4141`}
            title="Book a call with Aventera Media"
            loading="lazy"
            className="h-[700px] w-full bg-black"
          />
        </GlassCard>
      </PageHero>

      <section id="message" className="scroll-mt-16 bg-charcoal py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className={heading}>Send us a message</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-paper/70">
              Or email us directly at{' '}
              <a href={`mailto:${site.email}`} className="text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright">
                {site.email}
              </a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
