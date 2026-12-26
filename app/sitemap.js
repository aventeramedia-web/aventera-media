import { posts } from '@/lib/blog';
import { pages, site } from '@/lib/site';

export default function sitemap() {
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...posts.map((p) => ({ url: `${site.url}${p.path}`, lastModified: p.updated || p.date })),
  ];
}
