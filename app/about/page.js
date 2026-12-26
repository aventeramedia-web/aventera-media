import Link from 'next/link';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import GlassCard, { BigValue, Facts } from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import PointList from '@/components/PointList';
import ServiceCards from '@/components/ServiceCards';
import { heading } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/about';
const description =
  'Aventera Media is the storytelling and media arm for startups, founders and VCs, creating launch videos and producing podcasts that get them seen and remembered.';

export const metadata = pageMetadata({ path, title: 'About Us | Aventera Media', description });

const beliefs = [
  {
    title: 'Story before polish',
    text: 'Beautiful footage means little without a reason to watch. We start with the idea people should remember, then make it look great.',
  },
  {
    title: 'Sound like you',
    text: 'Your voice and point of view shape every edit, so the work feels like it came from you, not from a template.',
  },
  {
    title: 'Made to be seen',
    text: 'Every piece is planned for where it will live, from the feed to your homepage, so it reaches the people you want.',
  },
];

const facts = [
  { label: 'What we make', value: 'Launch films, podcasts and clips' },
  { label: 'Who for', value: 'Startups, founders and VCs' },
  { label: 'Founder', value: 'Prem Mishra' },
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'About Aventera Media', type: 'AboutPage' })} />
      <Header />
      <PageHero
        title="The storytelling & media arm you never had"
        intro="Great teams build things worth talking about, but rarely have the time to tell the story well. We step in as your media team, so your launches land and your ideas travel."
        photo={{ src: '/hero/city-night-poster.jpg', alt: 'A city skyline at night', position: 'object-center' }}
      >
        <GlassCard title="Aventera Media">
          <BigValue
            value={
              <>
                Made to be seen<span className="text-redBright">.</span>
              </>
            }
            label="Every piece is planned for where it will live"
            className="text-balance text-4xl md:text-7xl"
          />
          <Facts items={facts} stack />
        </GlassCard>
      </PageHero>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-12 md:px-10 lg:gap-16">
          <div>
            <h2 className={heading}>Why we exist</h2>
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-paper/70">
              <p>
                Startups, founders and investors move fast. They ship products, raise rounds and share hard-won
                lessons, yet most of it reaches far fewer people than it deserves.
              </p>
              <p>
                Aventera Media closes that gap. We turn launches into films people remember, and conversations into
                podcasts and clips that keep showing up where your audience spends its time.
              </p>
              <p>You bring the product, the expertise and the story. We handle the craft of getting it seen.</p>
            </div>
          </div>
          <PointList title="What we believe" items={beliefs} />
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className={heading}>Two ways we help</h2>
          <div className="mt-10">
            <ServiceCards />
          </div>
          <p className="mt-10 text-[15px] text-paper/60">
            Want to build stories with us?{' '}
            <Link href="/careers" className="text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright">
              See open roles
            </Link>
          </p>
        </div>
      </section>

      <CTA
        title="Let’s tell your story."
        text="Book a 30-minute call. Tell us what you’re working on, and we’ll show you how we’d bring it to life."
      />
      <Footer />
    </main>
  );
}
