import Image from 'next/image';
import Link from 'next/link';
import BlobBackground from '@/components/BlobBackground';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/casestudies';
const description =
  'Clients and case studies from Aventera Media: podcasting, trailers, clipping and launch video work for New Economies, Not Alone, Shashank Udupa, Minfluence and more.';

export const metadata = pageMetadata({ path, title: 'Clients and Case Studies | Aventera Media', description });

// A study without an href shows as "Coming soon". Without a cover, the logo sits on
// a red glow. Photos look faded until hovered.
const studies = [
  {
    href: '/casestudies/new-economies',
    client: 'New Economies',
    service: 'Podcasting',
    cover: '/case-studies/new-economies/hero.jpg',
    logo: { src: '/logos/new-economies.png', width: 884, height: 120 },
  },
  {
    href: '/casestudies/minfluence',
    client: 'Minfluence',
    service: 'Launch Video',
    cover: '/case-studies/minfluence/hero.jpg',
    logo: { src: '/logos/minfluence.png', width: 659, height: 106 },
  },
  {
    href: '/casestudies/not-alone',
    client: 'Not Alone',
    service: 'Podcasting',
    cover: '/case-studies/not-alone/hero.jpg',
    logo: { src: '/logos/not-alone.svg', width: 591, height: 144 },
  },
  {
    href: '/casestudies/shashank-udupa',
    client: 'Shashank Udupa',
    service: 'Podcasting',
    cover: '/case-studies/shashank-udupa/hero.jpg',
    logo: { src: '/logos/shashank-udupa.png', width: 720, height: 335, className: 'w-2/5' },
  },
  {
    href: '/casestudies/the-anatomy-of-a-dream',
    client: 'The Anatomy of a Dream',
    service: 'Podcasting',
    cover: '/case-studies/the-anatomy-of-a-dream/hero.jpg',
    logo: { src: '/logos/the-anatomy-of-a-dream.png', width: 720, height: 229, className: 'w-2/5' },
  },
  {
    href: '/casestudies/cluely',
    client: 'Cluely',
    service: 'Clipping',
    cover: '/case-studies/cluely/cover.jpg',
    logo: { src: '/logos/cluely.png', width: 458, height: 120 },
  },
  {
    href: '/casestudies/raj-shamani',
    client: 'Raj Shamani',
    service: 'Clipping',
    cover: '/case-studies/raj-shamani/cover.jpg',
    logo: { src: '/logos/figuring-out-media.png', width: 475, height: 120 },
  },
];

function StudyCard({ study }) {
  const { href, client, service, cover, logo } = study;

  const content = (
    <>
      <div
        className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-paper/10 bg-[radial-gradient(circle_at_50%_120%,#8f0808,#3a0404_45%,#120c0c_80%)]"
      >
        {cover && (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 1280px) 384px, (min-width: 640px) 50vw, 100vw"
            className="object-cover brightness-[.72] contrast-[.9] saturate-[.55] sepia-[.3] transition duration-500 group-hover:scale-105 group-hover:brightness-105 group-hover:contrast-100 group-hover:saturate-100 group-hover:sepia-0"
          />
        )}
        {cover && logo && <div className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/10" />}
        {logo && (
          <Image
            src={logo.src}
            alt=""
            width={logo.width}
            height={logo.height}
            className={`relative h-auto ${logo.className || 'w-1/2'} max-w-[240px]`}
          />
        )}
        {!href && (
          <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[13px] text-paper/80">Coming soon</span>
        )}
      </div>
      <p className="mt-5 text-sm text-paper/60">{service}</p>
      <h2 className="mt-2 text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{client}</h2>
    </>
  );

  return href ? (
    <Link href={href} className="group block rounded-2xl">
      {content}
    </Link>
  ) : (
    <div className="group">{content}</div>
  );
}

export default function CaseStudiesPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Clients', type: 'CollectionPage' })} />
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-24 pt-20 md:pb-32 md:pt-28">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <h1 className="text-center text-5xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-7xl">
            Clients<span className="text-redBright">.</span>
          </h1>
          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-y-16">
            {studies.map((s) => (
              <li key={s.client}>
                <StudyCard study={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA title="Want to be next?" text="Book a 30-minute call. Tell us what you’re working on, and we’ll tell you exactly where we’d start." />
      <Footer />
    </main>
  );
}
