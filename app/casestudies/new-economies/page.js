import Image from 'next/image';
import Link from 'next/link';
import BlobBackground from '@/components/BlobBackground';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import Testimonial from '@/components/Testimonial';
import YouTubeVideo from '@/components/YouTubeVideo';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema, testimonialVideo, youtubeVideo } from '@/lib/site';

const path = '/casestudies/new-economies';
const description =
  'How Aventera Media edits, packages and distributes Ollie Forsyth’s New Economies podcast, growing it from 11K to 45K YouTube subscribers.';

export const metadata = pageMetadata({ path, title: 'New Economies Case Study | Aventera Media', description });

const card = 'rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black';
const img = '/case-studies/new-economies';

const recent = { id: 'DAJ_12_qE0k', title: 'AI Now Writes 80% of Our Code. Here’s What Changed.' };

const challenges = [
  { title: 'A small channel', text: 'World-class guests, but only 11K YouTube subscribers to hear them.' },
  { title: 'Clips without a hook', text: 'Clips led with the guest’s handle instead of a reason to stop scrolling.' },
  { title: 'Four feeds to fill', text: 'Every weekly episode had to reach people on YouTube, X, Instagram and LinkedIn.' },
];

const blueprint = [
  { title: 'Podcast editing', text: 'The full episode edited end to end: multicam cuts, pacing, sound and the trailer.' },
  { title: 'Packaging', text: 'One bold claim and one face per thumbnail, with titles and A/B tests for every episode.' },
  { title: 'Clips and hooks', text: 'Clips from every episode, each with a written hook and an on-video title.' },
  { title: 'Distribution', text: 'Native posts on YouTube, X, Instagram and LinkedIn, with results reviewed weekly.' },
];

const clips = [
  { src: 'x-reid-hoffman.jpg', width: 740, height: 826, value: '58K views', label: 'Reid Hoffman on Sam Altman', alt: 'Post on X with a Reid Hoffman clip, 58K views' },
  { src: 'x-peter-deng.jpg', width: 738, height: 826, value: '23.8K views', label: 'Peter Deng on Uber', alt: 'Post on X with a Peter Deng clip about Uber, 23.8K views' },
];

const results = [
  {
    platform: 'YouTube',
    value: '11K → 45K',
    label: 'subscribers',
    text: '490K views in 90 days. The best episode reached 236K views and 2.2M impressions.',
  },
  {
    platform: 'LinkedIn',
    value: '675K',
    label: 'impressions in 28 days',
    text: 'Up 2,093% on the 28 days before. 332K members reached, with 88% of impressions out-of-network.',
  },
  {
    platform: 'X',
    value: '58K',
    label: 'views on one clip',
    text: 'Reid Hoffman on Sam Altman. A Peter Deng clip about Uber added another 23.8K.',
  },
];

const heading = 'text-balance text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-4xl';
const body = 'text-[17px] leading-relaxed text-paper/70';

function Shot({ src, alt, width, height, sizes }) {
  return (
    <Image
      src={`${img}/${src}`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className="h-auto w-full rounded-2xl border border-paper/10"
    />
  );
}

export default function NewEconomiesPage() {
  return (
    <main>
      <JsonLd
        data={pageSchema({
          path,
          name: 'New Economies case study',
          type: 'WebPage',
          parent: { name: 'Case Studies', path: '/casestudies' },
          videos: [
            youtubeVideo({
              id: recent.id,
              name: recent.title,
              description: 'An episode of the New Economies podcast, edited and distributed by Aventera Media.',
              uploadDate: '2026-10-16T05:27:56-07:00',
              duration: 'PT64M25S',
            }),
            testimonialVideo,
          ],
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
            <p className="text-sm text-paper/60">Podcasting · Case study · 2026</p>
            <h1 className="mt-4 text-balance text-5xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-7xl">
              New Economies<span className="text-redBright">.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-balance font-sub text-lg leading-relaxed tracking-normal text-paper/70 md:text-xl">
              How we helped Ollie Forsyth’s podcast grow from 11K to 45K subscribers.
            </p>
          </div>

          <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-video md:mt-16">
            <Image
              src={`${img}/hero.jpg`}
              alt="Ollie Forsyth, host of New Economies, at the table in the podcast studio"
              fill
              priority
              sizes="(min-width: 1152px) 1072px, 100vw"
              className="object-cover object-[45%_50%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 via-35% to-transparent to-65%" />
            <Image
              src="/logos/new-economies.png"
              alt=""
              width={884}
              height={120}
              className="absolute bottom-[14%] left-1/2 h-auto w-3/5 max-w-[460px] -translate-x-1/2"
            />
          </div>
        </div>
      </section>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <p className="text-xl leading-relaxed text-paper/85">
            Ollie Forsyth had the guests: Reid Hoffman, Joanna Stern, Peter Deng. What the show needed was an audience to
            match. We took on the editing, the packaging and the clips, and built a weekly system to get every episode seen.
          </p>
          <dl className={`${card} mt-10 p-6`}>
            <dt className="text-sm text-paper/60">Industry</dt>
            <dd className="mt-2 text-[17px] text-paper">AI, tech and new media</dd>
          </dl>

          <h2 className={`${heading} mt-16 md:mt-20`}>About</h2>
          <p className={`${body} mt-5`}>
            New Economies is a series of long-form conversations with the founders, CEOs and investors building AI, tech and
            new media. Its host, Ollie Forsyth, is the founder of New Economies and New Media, and an angel investor. Forsyth also
            runs the NEW MEDIA Summit, launched with Yahoo at SF Tech Week.
          </p>
          <p className="mt-10 border-l-2 border-redBright pl-6 text-balance text-2xl font-heading font-normal leading-snug tracking-[-0.02em] text-paper md:text-3xl">
            The guest list was already world-class. The channel sat at 11K subscribers.
          </p>

          <h2 className={`${heading} mt-16 md:mt-20`}>The challenges</h2>
          <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
            {challenges.map((c) => (
              <li key={c.title} className="grid gap-1 py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
                <h3 className="text-[17px] text-paper">{c.title}</h3>
                <p className={body}>{c.text}</p>
              </li>
            ))}
          </ul>

          <h2 className={`${heading} mt-16 md:mt-20`}>The blueprint</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {blueprint.map((b) => (
              <li key={b.title} className={`${card} p-6 md:p-7`}>
                <h3 className="text-xl font-heading font-normal tracking-[-0.025em] text-paper">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className={heading}>The work</h2>
          <YouTubeVideo
            id={recent.id}
            title={recent.title}
            className="mt-10 aspect-video w-full rounded-2xl border border-paper/10 bg-black"
          />
          <ul className="mt-6 grid grid-cols-2 items-start gap-4 md:gap-6">
            {clips.map((c) => (
              <li key={c.src}>
                <Shot src={c.src} width={c.width} height={c.height} sizes="(min-width: 1152px) 524px, 50vw" alt={c.alt} />
                <p className="mt-4 text-lg font-heading font-normal tracking-[-0.02em] text-paper">{c.value}</p>
                <p className="mt-1 text-sm leading-snug text-paper/60">{c.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className={heading}>Results by platform</h2>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {results.map((r) => (
              <li key={r.platform} className={`${card} p-6 md:p-8`}>
                <h3 className="text-sm text-paper/60">{r.platform}</h3>
                <p className="mt-5 whitespace-nowrap text-4xl font-heading font-normal tracking-[-0.025em] text-paper xl:text-5xl">
                  {r.value}
                </p>
                <p className="mt-2 text-[15px] text-paper">{r.label}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-paper/65">{r.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1894fr_1142fr]">
            <Shot
              src="youtube-90-days.jpg"
              width={1610}
              height={850}
              sizes="(min-width: 1024px) 660px, 100vw"
              alt="YouTube Studio showing 4.9 lakh (490K) views in 90 days and 45,116 subscribers"
            />
            <Shot
              src="linkedin.jpg"
              width={834}
              height={730}
              sizes="(min-width: 1024px) 400px, 100vw"
              alt="LinkedIn analytics chart rising to 675,177 impressions, up 2,093%"
            />
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-16 md:px-10 md:py-24">
        <h2 className={`${heading} text-center`}>In their words</h2>
        <Testimonial className="mt-10" />
      </section>

      <CTA title="Want this for your show?" text="Book a 30-minute call. We’ll look at your show and tell you exactly where we’d start." />
      <Footer />
    </main>
  );
}
