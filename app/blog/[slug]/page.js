import { notFound } from 'next/navigation';
import ArticleBody, { Inline } from '@/components/ArticleBody';
import AskAI from '@/components/AskAI';
import AuthorCard from '@/components/AuthorCard';
import BlogCard from '@/components/BlogCard';
import BlogCover, { coverFrame } from '@/components/BlogCover';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import GlassCard from '@/components/GlassCard';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import PhotoTop from '@/components/PhotoTop';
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
        <PhotoTop
          back={{ href: '/blog', label: 'All articles' }}
          media={<BlogCover name={post.cover} className="absolute inset-0 !rounded-none !border-0" />}
          photo={{ frame: coverFrame, offset: 'md:mt-2' }}
          overlap="md:-mt-32"
          head={
            <>
              <h1 className="text-balance text-4xl font-heading font-semibold leading-[1.08] tracking-[-0.025em] text-paper md:text-5xl">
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
                )}{' '}
                · <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
            </>
          }
        >
          <GlassCard title="The short answer" note={<><span className="hidden sm:inline">{post.category} · </span>{post.minutes} min read</>}>
            <p className="p-6 text-lg leading-relaxed text-paper/90 md:p-8 md:text-xl md:leading-relaxed">
              <Inline text={post.answer} />
            </p>
          </GlassCard>
        </PhotoTop>

        <div className="bg-charcoal py-14 md:py-20">
          <div className="mx-auto max-w-3xl px-6 md:px-10">
            <AskAI
              label="Summarize this article with AI"
              prompt={`Summarize the key points of this article: ${site.url}${post.path}`}
              className="border-y border-paper/10 py-6 sm:flex sm:items-center sm:justify-between sm:[&>p]:mb-0"
            />

            <nav
              aria-label="In this article"
              className="border-b border-paper/10 py-8"
            >
              <p className="text-sm text-paper/60">In this article</p>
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
                <h2 id="faq" className="scroll-mt-28 text-2xl font-heading font-semibold tracking-[-0.025em] text-paper md:text-3xl">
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
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className="text-3xl font-heading font-semibold tracking-[-0.025em] text-paper md:text-4xl">Keep reading</h2>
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
