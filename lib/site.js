import { authors } from './authors';
import { roles } from './careers';
import { plain } from './text';

// Facts shared by the metadata, structured data, sitemap and robots.txt.
export const site = {
  name: 'Aventera Media',
  url: 'https://www.aventeramedia.in',
  email: 'contact@aventeramedia.in',
  title: 'Aventera Media | Launch Videos & Podcast Production',
  // Shown under the homepage heading.
  tagline: 'The Storytelling & media arm for Podcasts and Companies',
  // Read by search engines and AI assistants.
  description:
    'Aventera Media is a podcast and launch video agency. We help podcasts and companies build authority through production, clips and distribution.',
  profiles: ['https://www.instagram.com/aventeramedia', 'https://www.linkedin.com/company/aventera-media', 'https://www.youtube.com/@AventeraMedia'],
};

export const pages = [
  '/',
  '/launch-videos',
  '/podcasting',
  '/casestudies',
  '/casestudies/new-economies',
  '/casestudies/minfluence',
  '/casestudies/not-alone',
  '/casestudies/shashank-udupa',
  '/casestudies/the-anatomy-of-a-dream',
  '/casestudies/cluely',
  '/casestudies/raj-shamani',
  '/blog',
  '/about',
  '/contact',
  '/careers',
  ...roles.map((r) => `/careers/${r.slug}`),
];

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

const personNode = (name) => {
  const person = authors[name];
  return {
    '@type': 'Person',
    name,
    ...(person && {
      '@id': `${site.url}/#${name.toLowerCase().replace(/\s+/g, '-')}`,
      jobTitle: person.jobTitle,
      description: person.bio,
      image: `${site.url}${person.photo}`,
      sameAs: [person.linkedin, person.x],
    }),
  };
};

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
      founder: personNode('Prem Mishra'),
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

// Films shown on the site. Details match the published videos.
export const launchFilm = {
  name: 'Minfluence launch video',
  description: 'The 1:45 launch film Aventera Media made for Minfluence, a platform that turns SaaS users into LinkedIn advocates.',
  thumbnailUrl: `${site.url}/videos/posters/launch-teaser.jpg`,
  uploadDate: '2026-09-11T02:40:33+05:30',
  duration: 'PT1M45S',
  contentUrl: `${site.url}/videos/launch-teaser.mp4`,
};

export const testimonialVideo = {
  name: 'New Economies on working with Aventera Media',
  description: 'A 30-second video testimonial from New Economies about working with Prem Mishra and Aventera Media on clips and social posts.',
  thumbnailUrl: `${site.url}/videos/posters/new-economies-testimonial.jpg`,
  uploadDate: '2026-12-27T00:00:00+05:30',
  duration: 'PT30S',
  contentUrl: `${site.url}/videos/new-economies-testimonial.mp4`,
};

export const youtubeVideo = ({ id, name, description, uploadDate, duration }) => ({
  name,
  description,
  uploadDate,
  duration,
  thumbnailUrl: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  embedUrl: `https://www.youtube.com/embed/${id}`,
});

const videoNodes = (url, videos = []) =>
  videos.map((v, i) => ({ '@type': 'VideoObject', '@id': `${url}#video-${i + 1}`, ...v }));

const faqNode = (url, faqs) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
  })),
});

export function serviceSchema({ path, name, description, audience, faqs, videos }) {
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
        audience: { '@type': 'BusinessAudience', audienceType: audience },
      },
      faqNode(url, faqs),
      ...videoNodes(url, videos),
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
// `person` adds someone the page introduces, by their name in lib/authors.js.
export function pageSchema({ path, name, type, parent, videos, person }) {
  const url = `${site.url}${path}`;
  const crumbs = [{ name: 'Home', item: `${site.url}/` }];
  if (parent) crumbs.push({ name: parent.name, item: `${site.url}${parent.path}` });
  crumbs.push({ name, item: url });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': type, '@id': `${url}#page`, name, url, isPartOf: { '@id': websiteId }, about: { '@id': organizationId } },
      ...(person ? [{ ...personNode(person), url: `${url}#founder`, worksFor: { '@type': 'Organization', '@id': organizationId, name: site.name, url: `${site.url}/` } }] : []),
      ...videoNodes(url, videos),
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
      author: { ...personNode(author), worksFor: { '@id': organizationId } },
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
    graph.push(faqNode(url, faqs));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
