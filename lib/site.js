import { roles } from './careers';

// Facts shared by the metadata, structured data, sitemap and robots.txt.
export const site = {
  name: 'Aventera Media',
  url: 'https://www.aventeramedia.in',
  email: 'contact@aventeramedia.in',
  title: 'Aventera Media | Launch Videos & Podcast Production',
  description:
    'Aventera Media creates launch videos and produces podcasts for startups, founders and VCs, from scripting and editing to repurposing and distribution.',
  profiles: ['https://www.instagram.com/aventeramedia', 'https://www.linkedin.com/company/aventera-media'],
};

export const pages = [
  '/',
  '/launch-videos',
  '/podcasting',
  '/casestudies',
  '/casestudies/new-economies',
  '/casestudies/minfluence',
  '/blog',
  '/about',
  '/contact',
  '/careers',
  ...roles.map((r) => `/careers/${r.slug}`),
];

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: site.name,
      alternateName: 'Aventera',
      url: `${site.url}/`,
      logo: `${site.url}/logo-square.png`,
      description: site.description,
      email: site.email,
      sameAs: site.profiles,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: site.name,
      alternateName: ['Aventera', 'aventeramedia.in'],
      url: `${site.url}/`,
      inLanguage: 'en',
      publisher: { '@id': organizationId },
    },
  ],
};

export function serviceSchema({ path, name, description }) {
  const url = `${site.url}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name,
        serviceType: name,
        description,
        url,
        provider: { '@type': 'Organization', '@id': organizationId, name: site.name, url: `${site.url}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  };
}

// For About, Contact and Careers pages: what the page is, plus a breadcrumb.
export function pageSchema({ path, name, type, parent }) {
  const url = `${site.url}${path}`;
  const crumbs = [{ name: 'Home', item: `${site.url}/` }];
  if (parent) crumbs.push({ name: parent.name, item: `${site.url}${parent.path}` });
  crumbs.push({ name, item: url });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': type, '@id': `${url}#page`, name, url, isPartOf: { '@id': websiteId }, about: { '@id': organizationId } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
      },
    ],
  };
}

// For blog articles: the article, its FAQ and a breadcrumb.
export function articleSchema({ path, title, description, date, updated, category, words, author, faqs }) {
  const url = `${site.url}${path}`;
  const organization = { '@type': 'Organization', '@id': organizationId, name: site.name, url: `${site.url}/` };
  const graph = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      datePublished: date,
      dateModified: updated || date,
      articleSection: category,
      wordCount: words,
      inLanguage: 'en',
      image: `${site.url}/opengraph-image.png`,
      author: { '@type': 'Person', name: author, worksFor: { '@id': organizationId } },
      publisher: { ...organization, logo: { '@type': 'ImageObject', url: `${site.url}/logo-square.png` } },
      isPartOf: { '@id': websiteId },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    },
  ];
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
