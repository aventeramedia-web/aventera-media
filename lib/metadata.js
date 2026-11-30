import { site } from './site';

// A page's openGraph replaces the layout's, so the shared fields are repeated here.
export function pageMetadata({ path, title, description }) {
  const images = ['/opengraph-image.png'];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
