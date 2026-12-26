import Link from 'next/link';
import BlogCover from './BlogCover';

export default function BlogCard({ post, as: Heading = 'h2' }) {
  return (
    <Link href={post.path} className="group block rounded-2xl">
      <BlogCover name={post.cover} className="aspect-[16/9]" />
      <p className="mt-5 text-sm text-paper/60">
        {post.category} · {post.minutes} min read
      </p>
      <Heading className="mt-2 text-balance text-xl font-heading font-semibold leading-snug tracking-[-0.02em] text-paper transition-colors group-hover:text-redBright md:text-2xl">
        {post.title}
      </Heading>
      <p className="mt-3 text-sm text-paper/60">Posted by {post.author}</p>
    </Link>
  );
}
