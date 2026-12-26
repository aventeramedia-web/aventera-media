import Link from 'next/link';
import BlobBackground from '@/components/BlobBackground';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/casestudies/minfluence';
const description =
  'The launch video Aventera Media made for Minfluence: a 1:45 motion film that takes viewers from the problem to the product.';

export const metadata = pageMetadata({ path, title: 'Minfluence Launch Video Case Study | Aventera Media', description });

const card = 'rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black';

const facts = [
  { label: 'Client', value: 'Minfluence' },
  { label: 'Service', value: 'Launch video' },
  { label: 'Length', value: '1:45' },
];

// Follows the order of the finished film.
const story = [
  {
    title: 'Open on the problem',
    text: 'The first line asks viewers if they’re struggling with high customer acquisition costs. The product comes after.',
  },
  {
    title: 'Meet the product',
    text: 'Minfluence gets a clear introduction by name, then a one-line promise: it turns your users into LinkedIn advocates.',
  },
  {
    title: 'Show how it works',
    text: 'Animated product screens walk through the steps: create a campaign, set the content guidelines, check posts and reward people.',
  },
  {
    title: 'Land the payoff',
    text: 'Leads flow into the tools teams already use, and the film closes on the offer: 100% free forever.',
  },
];

export default function MinfluencePage() {
  return (
    <main>
      <JsonLd
        data={pageSchema({
          path,
          name: 'Minfluence case study',
          type: 'WebPage',
          parent: { name: 'Case Studies', path: '/casestudies' },
        })}
      />
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-16 pt-12 md:pb-24 md:pt-16">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
          <Link href="/casestudies" className="text-sm text-paper/60 transition-colors hover:text-paper">
            ← All case studies
          </Link>
          <p className="mt-10 text-sm font-medium uppercase tracking-widest text-redBright">Launch Video · Minfluence</p>
          <h1 className="mt-4 max-w-4xl text-balance text-4xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper sm:text-5xl md:text-6xl lg:text-7xl">
            A whole platform, introduced in under two minutes<span className="text-redBright">.</span>
          </h1>
          <p className="mt-6 max-w-2xl font-sub text-lg leading-relaxed tracking-normal text-paper/70">
            Minfluence helps SaaS companies turn their users into LinkedIn advocates. We made the launch film that explains it.
          </p>

          <video
            src="/videos/launch-teaser.mp4"
            poster="/videos/posters/launch-teaser.jpg"
            controls
            playsInline
            preload="none"
            aria-label="Minfluence launch video, 1:45"
            className="mt-12 aspect-video w-full rounded-2xl border border-paper/10 bg-black"
          />

          <dl className={`${card} mt-5 grid divide-y divide-paper/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
            {facts.map((f) => (
              <div key={f.label} className="px-6 py-5">
                <dt className="text-sm text-paper/60">{f.label}</dt>
                <dd className="mt-1 text-xl font-heading font-normal tracking-[-0.025em] text-paper">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <span className="text-sm font-medium uppercase tracking-widest text-redBright">Inside the film</span>
          <h2 className="mt-3 max-w-3xl text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
            Problem first, product second
          </h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {story.map((s, i) => (
              <li key={s.title} className={`${card} p-7`}>
                <span className="text-3xl font-heading font-normal tracking-[-0.025em] text-redBright">{i + 1}</span>
                <h3 className="mt-5 text-xl font-heading font-normal tracking-[-0.025em] text-paper">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-[15px] text-paper/60">
            Planning a launch?{' '}
            <Link href="/launch-videos" className="text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright">
              See how we make launch videos
            </Link>
          </p>
        </div>
      </section>

      <CTA title="Let’s make your launch land." text="Book a 30-minute call. Tell us what you’re launching, and we’ll share how we’d tell the story." />
      <Footer />
    </main>
  );
}
