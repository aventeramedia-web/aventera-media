import Image from 'next/image';
import Link from 'next/link';
import BlobBackground from '@/components/BlobBackground';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/casestudies/new-economies';
const description =
  'How Aventera Media edits, packages and distributes Ollie Forsyth’s New Economies podcast, growing it from 11K to 45K YouTube subscribers.';

export const metadata = pageMetadata({ path, title: 'New Economies Case Study | Aventera Media', description });

const card = 'rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black';
const img = '/case-studies/new-economies';

const results = [
  { source: 'YouTube', value: '11K → 45K', label: 'subscribers' },
  { source: 'YouTube · best episode', value: '236K', label: 'views and 2.2M impressions' },
  { source: 'YouTube · 90 days', value: '490K', label: 'channel views' },
  { source: 'YouTube · 28 days', value: '91K', label: 'monthly audience' },
  { source: 'X · one clip', value: '58K', label: 'views on a Reid Hoffman clip' },
  { source: 'LinkedIn · 28 days', value: '675K', label: 'impressions' },
];

const client = [
  {
    title: 'The host',
    text: 'Ollie Forsyth, founder of New Economies and New Media, and an angel investor. Runs the NEW MEDIA Summit, launched with Yahoo at SF Tech Week.',
  },
  {
    title: 'The guests',
    text: 'Reid Hoffman, Peter Deng (Felicis), Mercedes Bent, Sanjit Biswas (Samsara), Will Robinson (Plaid), Carter Reum (M13) and Joanna Stern.',
  },
  {
    title: 'The ask',
    text: 'Edit every weekly episode and its trailer, then turn it into reach on YouTube, X, Instagram and LinkedIn.',
  },
];

const system = [
  { title: 'Podcast editing', text: 'The full episode edited end to end: multicam cuts, pacing, sound and the trailer.' },
  { title: 'Packaging', text: 'Thumbnails, titles and A/B tests for every episode.' },
  { title: 'Clips and hooks', text: 'Clips from every episode, each with a written hook and an on-video title.' },
  { title: 'Distribution', text: 'Native posts on YouTube, X, Instagram and LinkedIn, with results reviewed weekly.' },
];

function Heading({ eyebrow, title, text }) {
  return (
    <div className="max-w-3xl">
      <span className="text-sm font-medium uppercase tracking-widest text-redBright">{eyebrow}</span>
      <h2 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-[17px] leading-relaxed text-paper/70">{text}</p>}
    </div>
  );
}

function Stats({ items }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-6 border-t border-paper/10 pt-6">
      {items.map((s) => (
        <li key={s.label}>
          <p className="text-3xl font-heading font-normal tracking-[-0.025em] text-paper">{s.value}</p>
          <p className="mt-1 text-sm leading-snug text-paper/60">{s.label}</p>
        </li>
      ))}
    </ul>
  );
}

// Text and numbers on one side, proof on the other.
function Chapter({ eyebrow, title, text, stats, children, dark }) {
  return (
    <section className={`py-16 md:py-24 ${dark ? 'bg-charcoal' : 'bg-black'}`}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <Heading eyebrow={eyebrow} title={title} text={text} />
          <Stats items={stats} />
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Shot({ src, alt, width, height, half }) {
  return (
    <Image
      src={`${img}/${src}`}
      alt={alt}
      width={width}
      height={height}
      sizes={half ? '(min-width: 1024px) 310px, 50vw' : '(min-width: 1024px) 620px, 100vw'}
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
        })}
      />
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-16 pt-12 md:pb-24 md:pt-16">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
          <Link href="/casestudies" className="text-sm text-paper/60 transition-colors hover:text-paper">
            ← All case studies
          </Link>
          <p className="mt-10 text-sm font-medium uppercase tracking-widest text-redBright">Case study · New Economies</p>
          <h1 className="mt-4 max-w-4xl text-balance text-4xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper sm:text-5xl md:text-6xl lg:text-7xl">
            From 11K to 45K subscribers, one episode at a time<span className="text-redBright">.</span>
          </h1>
          <p className="mt-6 max-w-2xl font-sub text-lg leading-relaxed tracking-normal text-paper/70">
            How we edit, package and distribute Ollie Forsyth’s New Economies podcast across YouTube, X, Instagram and
            LinkedIn.
          </p>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <li key={r.source + r.value} className={`${card} p-6 md:p-7`}>
                <p className="text-sm text-paper/60">{r.source}</p>
                <p className="mt-4 text-4xl font-heading font-normal tracking-[-0.025em] text-paper md:text-5xl">{r.value}</p>
                <p className="mt-2 text-[15px] text-paper/65">{r.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <Heading
            eyebrow="The starting point"
            title="Great guests, a small channel"
            text="New Economies is a series of long-form conversations with the founders, CEOs and investors building AI, tech and new media. The guest list was already world-class. But the channel sat at 11K subscribers, and clips led with the guest’s handle instead of a hook."
          />
          <div className={`${card} mt-12 grid divide-y divide-paper/10 md:grid-cols-3 md:divide-x md:divide-y-0`}>
            {client.map((c) => (
              <div key={c.title} className="p-7 md:p-8">
                <h3 className="text-xl font-heading font-normal tracking-[-0.025em] text-paper">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Chapter
        dark
        eyebrow="Thumbnails"
        title="One claim, one face"
        text="A big all-caps headline states the guest’s boldest claim. Solo shots get a name card with role and arrow; conversations get the studio two-shot. The channel page reads as one show."
        stats={[
          { value: '15K', label: 'views, Peter Deng episode' },
          { value: '10K', label: 'views, Mercedes Bent episode' },
        ]}
      >
        <Shot src="thumbnails.jpg" width={1550} height={836} alt="Six New Economies episode thumbnails in one matching style" />
      </Chapter>

      <Chapter
        eyebrow="YouTube"
        title="Half a million views in 90 days"
        text="Steady weekly releases keep the channel between 3K and 10K views a day, and YouTube is recommending the show: 95% of views in the last 28 days came from its home feed and suggested videos."
        stats={[
          { value: '490K', label: 'views in 90 days' },
          { value: '95%', label: 'of views from browse and suggested' },
        ]}
      >
        <Shot
          src="youtube-90-days.jpg"
          width={1610}
          height={850}
          alt="YouTube Studio showing 4.9 lakh (490K) views in 90 days and 45,116 subscribers"
        />
      </Chapter>

      <Chapter
        dark
        eyebrow="X"
        title="Hook first, guest second"
        text="Every clip opens with the claim, not the handle. The tension comes first and the credibility after, and guests are tagged so their audience shares it."
        stats={[
          { value: '58K', label: 'views, Reid Hoffman on Sam Altman' },
          { value: '23.8K', label: 'views, Peter Deng on Uber' },
        ]}
      >
        <div className="grid grid-cols-2 items-start gap-3 md:gap-5">
          <Shot half src="x-reid-hoffman.jpg" width={740} height={826} alt="Post on X with a Reid Hoffman clip, 58K views" />
          <Shot half src="x-peter-deng.jpg" width={738} height={826} alt="Post on X with a Peter Deng clip about Uber, 23.8K views" />
        </div>
      </Chapter>

      <Chapter
        eyebrow="Clip design"
        title="Captions that carry the claim"
        text="Bold all-caps headlines for the hot takes, a clean name card for credibility moments, and key words in the coral of the show’s brand. Each format is cut natively for vertical feeds."
        stats={[
          { value: '36K', label: 'views, Joanna Stern at Yahoo' },
          { value: '16.4K', label: 'views, Anthropic IPO take' },
        ]}
      >
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-3 md:gap-5">
          <Shot half src="clip-joanna-stern.jpg" width={622} height={986} alt="Vertical clip of Joanna Stern speaking, with a name card" />
          <Shot half src="clip-ipo.jpg" width={622} height={986} alt="Vertical clip with the headline: The Anthropic IPO is bad news for regular investors" />
        </div>
      </Chapter>

      <Chapter
        dark
        eyebrow="LinkedIn"
        title="675K impressions in 28 days"
        text="Up 2,093% on the 28 days before, and most of it reached people outside Ollie’s own network."
        stats={[
          { value: '332K', label: 'members reached' },
          { value: '88%', label: 'out-of-network' },
        ]}
      >
        <div className="mx-auto max-w-lg">
          <Shot src="linkedin.jpg" width={834} height={730} alt="LinkedIn analytics chart rising to 675,177 impressions, up 2,093%" />
        </div>
      </Chapter>

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <Heading eyebrow="The weekly system" title="What we run every week" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {system.map((s, i) => (
              <li key={s.title} className={`${card} p-7`}>
                <span className="text-3xl font-heading font-normal tracking-[-0.025em] text-redBright">{i + 1}</span>
                <h3 className="mt-5 text-xl font-heading font-normal tracking-[-0.025em] text-paper">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTA title="Want this for your show?" text="Book a 30-minute call. We’ll look at your show and tell you exactly where we’d start." />
      <Footer />
    </main>
  );
}
