import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleBody, { Inline } from '@/components/ArticleBody';
import AskAI from '@/components/AskAI';
import AuthorCard from '@/components/AuthorCard';
import BlobBackground from '@/components/BlobBackground';
import BlogCard from '@/components/BlogCard';
import BlogCover from '@/components/BlogCover';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import { authors } from '@/lib/authors';
import { formatDate, getPost, posts, relatedPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { articleSchema, site } from '@/lib/site';

export const dynamicParams = false;

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMetadata({
    path: post.path,
    title: `${post.seoTitle || post.title} | Aventera Media`,
    description: post.description,
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', authors: [post.author], publishedTime: post.date, modifiedTime: post.updated || post.date },
  };
}

export default async function ArticlePage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const author = authors[post.author];
  const sections = post.blocks.filter((b) => b.type === 'h2');
  if (post.faqs.length) sections.push({ id: 'faq', text: 'Frequently asked questions' });

  return (
    <main>
      <JsonLd data={articleSchema(post)} />
      <Header />

      <article>
        <header id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pt-12 md:pt-16">
          <BlobBackground tone="dark" />
          <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
            <Link href="/blog" className="text-sm text-paper/60 transition-colors hover:text-paper">
              ← All articles
            </Link>
            <div className="mx-auto mt-10 max-w-3xl text-center">
              <p className="text-sm text-paper/60">
                {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
              </p>
              <h1 className="mt-4 text-balance text-4xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-6xl">
                {post.title}
              </h1>
              <p className="mt-6 text-[15px] text-paper/70">
                Posted by{' '}
                {author ? (
                  <a href="#author" className="text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-redBright">
                    {post.author}
                  </a>
                ) : (
                  <span className="text-paper">{post.author}</span>
                )}
              </p>
            </div>
            <BlogCover name={post.cover} className="mt-12 aspect-[16/9] md:aspect-[2/1]" />
          </div>
        </header>

        <div className="bg-black py-14 md:py-20">
          <div className="mx-auto max-w-3xl px-6 md:px-10">
            <div className="rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-6 md:p-8">
              <p className="text-sm font-medium text-redBright">The short answer</p>
              <p className="mt-3 text-lg leading-relaxed text-paper/90">
                <Inline text={post.answer} />
              </p>
            </div>

            <AskAI
              label="Summarize this article with AI"
              prompt={`Summarize the key points of this article: ${site.url}${post.path}`}
              className="mt-6 rounded-2xl border border-paper/10 bg-[#0b0a0a] p-6 sm:flex sm:items-center sm:justify-between sm:[&>p]:mb-0 md:px-8"
            />

            <nav
              aria-label="In this article"
              className="mt-6 rounded-2xl border border-paper/10 bg-[#0b0a0a] p-6 md:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/60">In this article</p>
              <ol className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="group flex gap-4 text-paper/80 transition-colors hover:text-paper">
                      <span className="w-5 shrink-0 pt-0.5 text-xs font-semibold leading-5 text-paper/50 transition-colors group-hover:text-redBright">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base leading-snug">{s.text}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-10">
              <ArticleBody blocks={post.blocks} />
            </div>

            {post.faqs.length > 0 && (
              <section className="mt-16">
                <h2 id="faq" className="scroll-mt-28 text-2xl font-heading font-normal tracking-[-0.025em] text-paper md:text-3xl">
                  Frequently asked questions
                </h2>
                <dl className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
                  {post.faqs.map((f) => (
                    <div key={f.q} className="py-6">
                      <dt className="text-lg text-paper">{f.q}</dt>
                      <dd className="mt-2 text-[17px] leading-relaxed text-paper/70">
                        <Inline text={f.answer} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {author && <AuthorCard author={author} />}
          </div>
        </div>
      </article>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <h2 className="text-3xl font-heading font-normal tracking-[-0.025em] text-paper md:text-4xl">Keep reading</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts(post).map((p) => (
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
