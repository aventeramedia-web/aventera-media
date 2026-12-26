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
  'Case studies from Aventera Media: podcasting, clipping and launch video work for New Economies, Cluely, Raj Shamani and Minfluence.';

export const metadata = pageMetadata({ path, title: 'Case Studies | Aventera Media', description });

// A study without an href shows as "Coming soon". Without a cover, the logo sits on
// a red glow, or on flat grey with `plain`. Photos look faded until hovered.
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
    plain: true,
    logo: { src: '/logos/minfluence.png', width: 659, height: 106 },
  },
  {
    client: 'Cluely',
    service: 'Clipping',
    cover: '/case-studies/cluely/cover.jpg',
    logo: { src: '/logos/cluely.png', width: 458, height: 120 },
  },
  {
    client: 'Raj Shamani',
    service: 'Clipping',
    cover: '/case-studies/raj-shamani/cover.jpg',
    logo: { src: '/logos/figuring-out-media.png', width: 475, height: 120 },
  },
];

function StudyCard({ study }) {
  const { href, client, service, cover, plain, logo } = study;

  const content = (
    <>
      <div
        className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-paper/10 ${
          plain ? 'bg-[#161616]' : 'bg-[radial-gradient(circle_at_50%_120%,#8f0808,#3a0404_45%,#120c0c_80%)]'
        }`}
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
            className={`relative h-auto w-1/2 max-w-[240px] ${plain ? 'opacity-60 transition-opacity group-hover:opacity-100' : ''}`}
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
      <JsonLd data={pageSchema({ path, name: 'Case Studies', type: 'CollectionPage' })} />
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-24 pt-20 md:pb-32 md:pt-28">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <h1 className="text-center text-5xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-7xl">
            Case Studies<span className="text-redBright">.</span>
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
