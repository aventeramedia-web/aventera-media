import Image from 'next/image';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import StudyHero from '@/components/StudyHero';
import StudySteps from '@/components/StudySteps';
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
  { icon: 'edit', title: 'Podcast editing', text: 'The full episode edited end to end: multicam cuts, pacing, sound and the trailer.' },
  { icon: 'hook', title: 'Packaging', text: 'One bold claim and one face per thumbnail, with titles and A/B tests for every episode.' },
  { icon: 'find', title: 'Clips and hooks', text: 'Clips from every episode, each with a written hook and an on-video title.' },
  { icon: 'post', title: 'Distribution', text: 'Native posts on YouTube, X, Instagram and LinkedIn, with results reviewed weekly.' },
];

const facts = [
  { label: 'YouTube, 90 days', value: '490K views' },
  { label: 'LinkedIn, 28 days', value: '675K impressions' },
  { label: 'Top clip on X', value: '58K views' },
];

const clips = [
  { src: 'x-reid-hoffman.jpg', href: 'https://x.com/ollieforsyth/status/2088238666380632441', width: 740, height: 826, value: '58K views', label: 'Reid Hoffman on Sam Altman', alt: 'Post on X with a Reid Hoffman clip, 58K views' },
  { src: 'x-peter-deng.jpg', href: 'https://x.com/ollieforsyth/status/2129755522614047051', width: 738, height: 826, value: '23.8K views', label: 'Peter Deng on Uber', alt: 'Post on X with a Peter Deng clip about Uber, 23.8K views' },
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
          parent: { name: 'Clients', path: '/casestudies' },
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

      <StudyHero
        logo={{ src: '/logos/new-economies.png', alt: 'New Economies', width: 884, height: 120, className: 'max-w-[280px] md:max-w-[460px]' }}
        tagline="How we helped Ollie Forsyth’s podcast grow from 11K to 45K subscribers."
        photo={{
          src: `${img}/hero.jpg`,
          alt: 'Ollie Forsyth, host of New Economies, at the table in the podcast studio',
          position: 'object-[45%_0%]',
          offset: 'md:mt-6',
          shortFade: true,
        }}
        title="New Economies × Aventera"
        note="2026"
        value={
          <>
            11K <span className="text-redBright">→</span> 45K
          </>
        }
        valueClass="whitespace-nowrap text-[2.75rem] md:text-8xl"
        label="YouTube subscribers"
        facts={facts}
      />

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
        </div>
      </section>

      <StudySteps steps={blueprint} photo={{ src: `${img}/hero.jpg`, position: 'object-[45%_0%]' }} />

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
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`See the post on X: ${c.label}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-5 text-sm text-paper transition-colors hover:border-paper/50 hover:bg-paper/10"
                >
                  See post <span aria-hidden="true">↗</span>
                </a>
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
