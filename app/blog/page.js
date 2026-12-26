import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import BlogCover, { coverFrame } from '@/components/BlogCover';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import GlassCard from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import { heading } from '@/components/ui';
import { posts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/blog';
const description =
  'Practical guides to launch videos, podcast production and distribution for tech companies: costs, scripts, clips, titles and what to do after you publish.';

export const metadata = pageMetadata({ path, title: 'Blog: Launch Videos & Podcasting | Aventera Media', description });

export default function BlogPage() {
  const [latest, ...rest] = posts;

  return (
    <main>
      <JsonLd data={pageSchema({ path, name: 'Blog', type: 'CollectionPage' })} />
      <Header />

      <PageHero
        title="Blog"
        intro="Straight answers on launch videos, podcasts and getting them seen."
        media={<BlogCover name={latest.cover} className="absolute inset-0 !rounded-none !border-0" />}
        photo={{ frame: coverFrame, offset: 'md:mt-2' }}
        overlap="md:-mt-32"
      >
        <GlassCard title="Latest article" note={`${latest.category} · ${latest.minutes} min read`}>
          <Link href={latest.path} className="group block p-6 transition-colors hover:bg-paper/5 md:p-10">
            <h2 className="text-balance text-3xl font-heading font-semibold leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
              {latest.title}
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-paper/70">{latest.description}</p>
            <p className="mt-5 text-sm text-paper/60">Posted by {latest.author}</p>
            <span className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-5 text-sm text-paper transition-colors group-hover:border-paper/50 group-hover:bg-paper/10">
              Read it <span aria-hidden="true">→</span>
            </span>
          </Link>
        </GlassCard>
      </PageHero>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className={heading}>All articles</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {rest.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} as="h3" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
