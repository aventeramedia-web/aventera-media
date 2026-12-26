import { posts } from '@/lib/blog';
import { site } from '@/lib/site';
import { studies } from '@/lib/studies';

export const dynamic = 'force-static';

// A plain summary of the site for AI assistants. New clients and articles appear by themselves.
const services = [
  { name: 'Podcasting', path: '/podcasting', text: 'Podcast editing and mixing, short clips for every platform, and distribution.' },
  { name: 'Launch Videos', path: '/launch-videos', text: 'Concept, script, storyboard, motion design, sound and final cuts for product launches.' },
];

const item = (name, path, text) => `- [${name}](${site.url}${path}): ${text}`;

export function GET() {
  const text = `# ${site.name}

> ${site.description}

## Services

${services.map((s) => item(s.name, s.path, s.text)).join('\n')}

## Case studies

${studies.filter((s) => s.href).map((s) => item(s.client, s.href, `${s.service} work for ${s.client}.`)).join('\n')}

## Blog

${posts.map((p) => item(p.title, p.path, p.description)).join('\n')}

## Company

${item('About', '/about', 'Who we are, and our founder Prem Mishra.')}
${item('Contact', '/contact', `Book a 30-minute call or email ${site.email}.`)}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
