import Image from 'next/image';
import Link from 'next/link';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import StudyHero from '@/components/StudyHero';
import StudySteps from '@/components/StudySteps';
import { pageMetadata } from '@/lib/metadata';
import { launchFilm, pageSchema } from '@/lib/site';

const path = '/casestudies/minfluence';
const description =
  'How Aventera Media made the launch video for Minfluence: the problem, the goals and the approach behind a 1:45 motion film.';

export const metadata = pageMetadata({ path, title: 'Minfluence Launch Video Case Study | Aventera Media', description });

const img = '/case-studies/minfluence';
const cover = `${img}/hero.jpg`;

const facts = [
  { label: 'Service', value: 'Launch Video' },
  { label: 'Format', value: 'Motion film' },
  { label: 'Product', value: 'SaaS platform' },
];

// Problems and steps follow the script of the finished film.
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

const steps = [
  { icon: 'find', title: 'Open on the problem', text: 'The first line is a question the audience already asks. The product waits until they’re nodding along.' },
  { icon: 'hook', title: 'One clear introduction', text: 'The name lands on its own, followed by a single promise: the platform that turns your users into LinkedIn advocates.' },
  { icon: 'edit', title: 'Show it, step by step', text: 'Animated product screens carry the story: create a campaign, set guidelines, approve posts, reward people.' },
  { icon: 'grow', title: 'Finish on the payoff', text: 'Leads flow into tools teams already use, like HubSpot and Zapier. Then the offer: 100% free forever.' },
];

const stills = [
  { src: 'problem.jpg', alt: 'Film still: Struggling with high customer acquisition costs?' },
  { src: 'product.jpg', alt: 'Film still: Meet Minfluence!' },
  { src: 'steps.jpg', alt: 'Film still: Approve or reject based on, above two posts waiting for review' },
  { src: 'payoff.jpg', alt: 'Film still: LinkedIn Posts = Pipeline' },
];

const heading = 'text-balance text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-4xl';
const body = 'text-[17px] leading-relaxed text-paper/70';

function Points({ title, items }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      <ul className="mt-8 divide-y divide-paper/10 border-y border-paper/10">
        {items.map((p) => (
          <li key={p.title} className="py-5">
            <h3 className="text-lg leading-snug text-paper">{p.title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-paper/70">{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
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
          parent: { name: 'Clients', path: '/casestudies' },
          videos: [launchFilm],
        })}
      />
      <Header />

      <StudyHero
        logo={{ src: '/logos/minfluence.png', alt: 'Minfluence', width: 659, height: 106, className: 'max-w-[240px] md:max-w-[340px]' }}
        tagline="A whole platform, introduced in under two minutes."
        photo={{ src: cover, alt: 'Two people on a video call', offset: 'md:mt-6', shortFade: true }}
        title="Minfluence × Aventera"
        value={
          <>
            1<span className="text-redBright">:</span>45
          </>
        }
        label="launch film, from problem to offer"
        facts={facts}
      />

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className={heading}>The film</h2>
          <p className={`${body} mt-4 max-w-2xl`}>
            Minfluence helps SaaS companies turn their own users into LinkedIn advocates. We made the launch film that introduces it.
          </p>
          <video
            src="/videos/launch-teaser.mp4"
            poster="/videos/posters/launch-teaser.jpg"
            controls
            playsInline
            preload="none"
            aria-label="Minfluence launch video, 1:45"
            className="mt-10 aspect-video w-full rounded-2xl border border-paper/10 bg-black"
          />
          <ul className="mt-4 grid grid-cols-2 gap-4 md:mt-6 md:grid-cols-4 md:gap-6">
            {stills.map((s) => (
              <li key={s.src}>
                <Image
                  src={`${img}/${s.src}`}
                  alt={s.alt}
                  width={1280}
                  height={720}
                  sizes="(min-width: 768px) 260px, 50vw"
                  className="h-auto w-full rounded-xl border border-paper/10"
                />
              </li>
            ))}
          </ul>
          <Link
            href="/launch-videos"
            className="mt-8 inline-block text-[15px] text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright"
          >
            See how we make launch videos
          </Link>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-12 md:px-10 lg:gap-16">
          <Points title="The problem" items={problems} />
          <Points title="The goals" items={goals} />
        </div>
      </section>

      <StudySteps steps={steps} photo={{ src: cover, position: 'object-left' }} />

      <CTA title="Let’s make your launch land." text="Book a 30-minute call. Tell us what you’re launching, and we’ll share how we’d tell the story." />
      <Footer />
    </main>
  );
}
