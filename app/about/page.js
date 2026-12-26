import Image from 'next/image';
import Link from 'next/link';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import GlassCard, { BigValue, Facts } from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import PointList from '@/components/PointList';
import { heading, outlineButton } from '@/components/ui';
import { authors } from '@/lib/authors';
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

const card = 'rounded-2xl bg-paper/[.045]';

const services = [
  {
    href: '/launch-videos',
    eyebrow: 'Launch',
    name: 'Launch Videos',
    text: 'Scripted, storyboarded and produced films that introduce your product or big news to the world.',
  },
  {
    href: '/podcasting',
    eyebrow: 'Grow',
    name: 'Podcasting',
    text: 'Edited, mixed and repurposed episodes, plus a plan that keeps you visible between them.',
  },
];

const facts = [
  { label: 'What we make', value: 'Launch films, podcasts and clips' },
  { label: 'Who for', value: 'Startups, founders and VCs' },
  { label: 'Founder', value: 'Prem Mishra' },
];

const founder = authors['Prem Mishra'];

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'About Aventera Media', type: 'AboutPage', person: 'Prem Mishra' })} />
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

      <section className="bg-charcoal py-16 md:py-24">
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

      <section id="founder" className="scroll-mt-20 bg-black py-16 md:py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:gap-12 md:px-10">
          <Image
            src={founder.photo}
            alt={founder.name}
            width={400}
            height={400}
            className="h-32 w-32 shrink-0 rounded-full object-cover md:h-40 md:w-40"
          />
          <div>
            <h2 className={heading}>{founder.name}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-paper/70">{founder.role}</p>
            <p className="mt-3 max-w-xl text-pretty text-[17px] leading-relaxed text-paper/70">
              Prem leads a team that handles production, packaging and distribution for podcasts, and launch films for
              companies.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                ['LinkedIn', founder.linkedin],
                ['X', founder.x],
              ].map(([name, href]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${founder.name} on ${name}`} className={outlineButton}>
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <p className="text-[15px] font-medium text-redBright">What we do</p>
          <h2 className={`${heading} mb-10 mt-1`}>Two ways we help</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className={`${card} group block p-7 transition-colors hover:bg-paper/[.08] md:p-8`}
              >
                <span className="rounded-lg bg-paper/[.07] px-3 py-1.5 text-xs font-semibold text-paper/80">
                  {s.eyebrow}
                </span>
                <h3 className="mt-6 text-2xl font-heading font-semibold tracking-[-0.025em] text-paper">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{s.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-paper">
                  Explore {s.name.toLowerCase()}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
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
