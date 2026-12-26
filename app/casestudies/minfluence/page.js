import Image from 'next/image';
import Link from 'next/link';
import BlobBackground from '@/components/BlobBackground';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { launchFilm, pageSchema } from '@/lib/site';

const path = '/casestudies/minfluence';
const description =
  'How Aventera Media made the launch video for Minfluence: the problem, the goals and the approach behind a 1:45 motion film.';

export const metadata = pageMetadata({ path, title: 'Minfluence Launch Video Case Study | Aventera Media', description });

const card = 'rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black';
const img = '/case-studies/minfluence';

// Problems and approach follow the script of the finished film.
const problems = [
  { title: 'Customers cost too much', text: 'SaaS companies are struggling with high customer acquisition costs.' },
  { title: 'The usual channels are fading', text: 'Ads, SEO and influencers are losing steam, and cost more for fewer leads.' },
  { title: 'Influencer campaigns are messy', text: 'Running them by hand means scattered people, posts and approvals.' },
];

const goals = [
  { title: 'Make a new idea click', text: 'Explain users-led growth to someone hearing about it for the first time.' },
  { title: 'Show the whole product', text: 'Walk through the platform, from first campaign to new leads, without it feeling like a tutorial.' },
  { title: 'Give a reason to start', text: 'End on a clear offer, so viewers know what to do next.' },
];

const approach = [
  {
    src: 'problem.jpg',
    alt: 'Film still: Struggling with high customer acquisition costs?',
    title: 'Open on the problem',
    text: 'The first line is a question the audience already asks. The product waits until they’re nodding along.',
  },
  {
    src: 'product.jpg',
    alt: 'Film still: Meet Minfluence!',
    title: 'One clear introduction',
    text: 'The name lands on its own, followed by a single promise: the platform that turns your users into LinkedIn advocates.',
  },
  {
    src: 'steps.jpg',
    alt: 'Film still: Approve or reject based on, above two posts waiting for review',
    title: 'Show it, step by step',
    text: 'Animated product screens carry the story: create a campaign, set guidelines, approve posts, reward people.',
  },
  {
    src: 'payoff.jpg',
    alt: 'Film still: LinkedIn Posts = Pipeline',
    title: 'Finish on the payoff',
    text: 'Leads flow into tools teams already use, like HubSpot and Zapier. Then the offer: 100% free forever.',
  },
];

const heading = 'text-balance text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-4xl';
const body = 'text-[17px] leading-relaxed text-paper/70';

function Points({ title, items }) {
  return (
    <>
      <h2 className={`${heading} mt-16 md:mt-20`}>{title}</h2>
      <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
        {items.map((p) => (
          <li key={p.title} className="grid gap-1 py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
            <h3 className="text-[17px] leading-relaxed text-paper">{p.title}</h3>
            <p className={body}>{p.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function MinfluencePage() {
  return (
    <main>
      <JsonLd
        data={pageSchema({
          path,
          name: 'Minfluence case study',
          type: 'WebPage',
          parent: { name: 'Case Studies', path: '/casestudies' },
          videos: [launchFilm],
        })}
      />
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pt-12 md:pt-16">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
          <Link href="/casestudies" className="text-sm text-paper/60 transition-colors hover:text-paper">
            ← All case studies
          </Link>
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="text-sm text-paper/60">Launch Video · Case study</p>
            <h1 className="mt-6">
              <Image
                src="/logos/minfluence.png"
                alt="Minfluence"
                width={659}
                height={106}
                priority
                className="mx-auto h-auto w-full max-w-[260px] md:max-w-[440px]"
              />
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-balance font-sub text-lg leading-relaxed tracking-normal text-paper/70 md:text-xl">
              A whole platform, introduced in under two minutes.
            </p>
          </div>

          <video
            src="/videos/launch-teaser.mp4"
            poster="/videos/posters/launch-teaser.jpg"
            controls
            playsInline
            preload="none"
            aria-label="Minfluence launch video, 1:45"
            className="mt-12 aspect-video w-full rounded-2xl border border-paper/10 bg-black md:mt-16"
          />
        </div>
      </section>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <h2 className={heading}>About</h2>
          <p className={`${body} mt-5`}>
            Minfluence helps SaaS companies turn their own users into LinkedIn advocates. Companies create a campaign, invite
            their users to post, approve the content and reward people for the engagement. We made the 1:45 launch film that
            introduces it.
          </p>

          <Points title="The problem" items={problems} />
          <Points title="The goals" items={goals} />
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className={heading}>Our approach</h2>
          <p className={`${body} mt-4 max-w-2xl`}>Problem first, product second. Every scene answers the question the last one raised.</p>
          <ol className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {approach.map((a, i) => (
              <li key={a.title}>
                <Image
                  src={`${img}/${a.src}`}
                  alt={a.alt}
                  width={1280}
                  height={720}
                  sizes="(min-width: 1152px) 524px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full rounded-2xl border border-paper/10"
                />
                <h3 className="mt-5 text-xl font-heading font-normal tracking-[-0.025em] text-paper">
                  <span className="mr-3 text-redBright">{i + 1}</span>
                  {a.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-paper/65">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <div className={`${card} p-8 text-center md:p-12`}>
            <h2 className={heading}>What we delivered</h2>
            <p className={`${body} mx-auto mt-4 max-w-lg text-balance`}>
              One 1:45 film that takes a viewer from the problem to the product, the steps and the offer.
            </p>
            <Link
              href="/launch-videos"
              className="mt-6 inline-block text-[15px] text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright"
            >
              See how we make launch videos
            </Link>
          </div>
        </div>
      </section>

      <CTA title="Let’s make your launch land." text="Book a 30-minute call. Tell us what you’re launching, and we’ll share how we’d tell the story." />
      <Footer />
    </main>
  );
}
