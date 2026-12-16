import Link from 'next/link';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { roles } from '@/lib/careers';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/careers';
const description =
  'Join Aventera Media and help startups, founders and VCs tell their stories through launch videos and podcasts. See our open roles.';

export const metadata = pageMetadata({ path, title: 'Careers — Join Our Team | Aventera Media', description });

export default function CareersPage() {
  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Careers at Aventera Media', type: 'CollectionPage' })} />
      <Header />
      <PageHero
        eyebrow="Careers"
        title="Join our team"
        intro="We help startups, founders and VCs get seen through launch videos and podcasting. If you love telling stories with an edit, we’d like to meet you."
      />

      <section className="bg-black pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="mb-8 flex items-center justify-between border-b border-paper/10 pb-4">
            <h2 className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper">Open roles</h2>
            <span className="rounded-lg border border-paper/15 px-3 py-1 text-sm text-paper/70">{roles.length}</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <Link
                key={r.slug}
                href={`/careers/${r.slug}`}
                className="group flex flex-col rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-7 transition-colors hover:border-paper/25"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-redBright">{r.team}</span>
                <h3 className="mt-4 text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{r.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-paper/65">{r.summary}</p>
                <span className="mt-6 flex items-center justify-between border-t border-paper/10 pt-5 text-sm text-paper/60">
                  {r.applyUrl ? 'Applications open' : 'Applications opening soon'}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors group-hover:border-paper/50"
                  >
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-12 text-center text-[15px] text-paper/60">
            Don’t see your role? We’re always happy to hear from great editors and storytellers.{' '}
            <Link href="/contact" className="text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright">
              Get in touch
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
