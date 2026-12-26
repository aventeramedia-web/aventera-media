import Link from 'next/link';
import Footer from '@/components/Footer';
import GlassCard from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { careersPhoto, roles } from '@/lib/careers';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/careers';
const description =
  'Join Aventera Media and help startups, founders and VCs tell their stories through launch videos and podcasts. See our open roles.';

export const metadata = pageMetadata({ path, title: 'Careers — Join Our Team | Aventera Media', description });

export default function CareersPage() {
  return (
    <main className="bg-black">
      <JsonLd data={pageSchema({ path, name: 'Careers at Aventera Media', type: 'CollectionPage' })} />
      <Header />
      <PageHero
        title="Join our team"
        intro="We help startups, founders and VCs get seen through launch videos and podcasting. If you love telling stories with an edit, we’d like to meet you."
        photo={careersPhoto}
      >
        <GlassCard title={<h2>Open roles</h2>} note={roles.length}>
          <ul className="divide-y divide-paper/15">
            {roles.map((r) => (
              <li key={r.slug}>
                <Link href={`/careers/${r.slug}`} className="group flex items-center gap-6 p-6 transition-colors hover:bg-paper/5 md:p-8">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-paper/60">{r.team}</p>
                    <h3 className="mt-2 text-2xl font-heading font-normal tracking-[-0.025em] text-paper md:text-3xl">{r.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-paper/70">{r.summary}</p>
                    <p className="mt-4 text-sm text-paper/60">{r.applyUrl ? 'Applications open' : 'Applications opening soon'}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors group-hover:border-paper/50 group-hover:bg-paper/10"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </GlassCard>
      </PageHero>

      <p className="mx-auto max-w-6xl px-6 py-16 text-center text-[15px] text-paper/60 md:px-10 md:py-24">
        Don’t see your role? We’re always happy to hear from great editors and storytellers.{' '}
        <Link href="/contact" className="text-paper underline decoration-redBright/60 underline-offset-4 hover:text-redBright">
          Get in touch
        </Link>
      </p>

      <Footer />
    </main>
  );
}
