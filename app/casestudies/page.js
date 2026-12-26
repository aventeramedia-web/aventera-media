import Image from 'next/image';
import Link from 'next/link';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

// This page is reached by its address only: it is deliberately left out of the
// menu, the footer and the sitemap.
const path = '/casestudies';
const description = 'See how Aventera Media edits, packages and distributes podcasts, and the results behind the work.';

export const metadata = pageMetadata({ path, title: 'Case Studies | Aventera Media', description });

const studies = [
  {
    href: '/casestudies/new-economies',
    client: 'New Economies',
    title: 'From 11K to 45K subscribers, one episode at a time',
    text: 'How we edit, package and distribute Ollie Forsyth’s podcast across YouTube, X, Instagram and LinkedIn.',
    image: '/case-studies/new-economies/thumbnails.jpg',
    imageAlt: 'Six New Economies episode thumbnails in one matching style',
    stats: [
      { value: '4x', label: 'subscribers' },
      { value: '490K', label: 'views in 90 days' },
      { value: '675K', label: 'LinkedIn impressions' },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Case Studies', type: 'CollectionPage' })} />
      <Header />
      <PageHero
        eyebrow="Case studies"
        title="The work, and what it did"
        intro="A closer look at the shows we work on: where they started, what we changed and what happened next."
      />

      <section className="bg-black pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl space-y-6 px-6 md:px-10">
          {studies.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group grid overflow-hidden rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black transition-colors hover:border-paper/25 lg:grid-cols-2"
            >
              <div className="flex items-center bg-charcoal p-5 md:p-8">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  width={1550}
                  height={836}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="h-auto w-full rounded-xl"
                />
              </div>
              <div className="p-7 md:p-10">
                <span className="text-xs font-semibold uppercase tracking-widest text-redBright">{s.client}</span>
                <h2 className="mt-4 text-balance text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper">
                  {s.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-paper/65">{s.text}</p>
                <ul className="mt-7 grid grid-cols-3 gap-4 border-t border-paper/10 pt-6">
                  {s.stats.map((x) => (
                    <li key={x.label}>
                      <p className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{x.value}</p>
                      <p className="mt-1 text-xs leading-snug text-paper/60">{x.label}</p>
                    </li>
                  ))}
                </ul>
                <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-paper">
                  Read the case study
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTA title="Want this for your show?" text="Book a 30-minute call. We’ll look at your show and tell you exactly where we’d start." />
      <Footer />
    </main>
  );
}
