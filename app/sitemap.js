import { pages, site } from '@/lib/site';

export default function sitemap() {
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}
