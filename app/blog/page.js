import Link from 'next/link';
import BlobBackground from '@/components/BlobBackground';
import BlogCard from '@/components/BlogCard';
import BlogCover from '@/components/BlogCover';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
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

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-24 pt-20 md:pb-32 md:pt-28">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <h1 className="text-center text-5xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-7xl">
            Blog<span className="text-redBright">.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-center font-sub text-lg leading-relaxed tracking-normal text-paper/70 md:text-xl">
            Straight answers on launch videos, podcasts and getting them seen.
          </p>

          <Link
            href={latest.path}
            className="group mt-16 grid items-center gap-6 rounded-3xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-4 transition-colors hover:border-paper/25 md:mt-20 lg:grid-cols-[3fr_2fr] lg:gap-10 lg:p-6"
          >
            <BlogCover name={latest.cover} className="aspect-[16/9]" />
            <div className="px-2 pb-4 lg:px-0 lg:pb-0 lg:pr-6">
              <p className="text-sm text-paper/60">
                {latest.category} · {latest.minutes} min read
              </p>
              <h2 className="mt-3 text-balance text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper transition-colors group-hover:text-redBright md:text-4xl">
                {latest.title}
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-paper/70">{latest.description}</p>
              <p className="mt-5 text-sm text-paper/60">Posted by {latest.author}</p>
            </div>
          </Link>

          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {rest.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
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
