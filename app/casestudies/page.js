import Image from 'next/image';
import Link from 'next/link';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/casestudies';
const description =
  'Case studies from Aventera Media: podcasting, clipping and launch video work for New Economies, Cluely, Raj Shamani and Minfluence.';

export const metadata = pageMetadata({ path, title: 'Case Studies | Aventera Media', description });

// A study without an href shows as "Coming soon". Leave out the logo when the
// cover image already includes it.
const studies = [
  {
    href: '/casestudies/new-economies',
    client: 'New Economies',
    service: 'Podcasting',
    featured: true,
    text: 'From 11K to 45K subscribers, one episode at a time.',
    cover: '/case-studies/new-economies/cover.jpg',
    logo: { src: '/logos/new-economies.png', width: 884, height: 120 },
  },
  {
    client: 'Cluely',
    service: 'Clipping',
    text: 'Short-form clips made for social feeds.',
    logo: { src: '/logos/cluely.png', width: 458, height: 120 },
  },
  {
    client: 'Raj Shamani',
    service: 'Clipping',
    text: 'Short clips from long-form conversations.',
    logo: { src: '/logos/figuring-out-media.png', width: 475, height: 120 },
  },
  {
    href: '/casestudies/minfluence',
    client: 'Minfluence',
    service: 'Launch Video',
    text: 'A whole platform, introduced in under two minutes.',
    cover: '/videos/posters/launch-teaser.jpg',
  },
];

function StudyCard({ study }) {
  const { href, client, service, featured, text, cover, logo } = study;

  const content = (
    <>
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-paper/10 bg-gradient-to-b from-[#1d1a19] to-[#0c0b0b]">
        {cover && (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 1152px) 524px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {cover && logo && <div className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/40" />}
        {logo && (
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            className={`relative h-auto w-1/2 max-w-[260px] ${href ? '' : 'opacity-60'}`}
          />
        )}
        {!href && (
          <span className="absolute left-4 top-4 rounded-full bg-paper/10 px-3.5 py-1.5 text-sm text-paper/80">Coming soon</span>
        )}
      </div>
      <p className="mt-5 text-sm text-paper/60">
        {featured && <span className="text-paper">Featured · </span>}
        {service}
      </p>
      <h2 className="mt-2 text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{client}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-paper/65">{text}</p>
    </>
  );

  return href ? (
    <Link href={href} className="group block rounded-2xl">
      {content}
    </Link>
  ) : (
    <div>{content}</div>
  );
}

export default function CaseStudiesPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Case Studies', type: 'CollectionPage' })} />
      <Header />
      <PageHero
        eyebrow="Case studies"
        title="The work, and what it did"
        intro="A closer look at the podcasts, clips and launch videos we make, and the people we make them for."
      />

      <section className="bg-black pb-24 md:pb-32">
        <ul className="mx-auto grid max-w-6xl gap-x-6 gap-y-12 px-6 sm:grid-cols-2 md:gap-y-16 md:px-10">
          {studies.map((s) => (
            <li key={s.client}>
              <StudyCard study={s} />
            </li>
          ))}
        </ul>
      </section>

      <CTA title="Want to be next?" text="Book a 30-minute call. Tell us what you’re working on, and we’ll tell you exactly where we’d start." />
      <Footer />
    </main>
  );
}
