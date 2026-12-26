import fs from 'node:fs';
import path from 'node:path';

// Every .md file in content/blog is an article. The file name is its address.
// See content/README.md for the format.
const dir = path.join(process.cwd(), 'content', 'blog');

export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

const row = (line) =>
  line
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

function parseBlock(block) {
  const lines = block.split('\n');
  if (block.startsWith('### ')) return { type: 'h3', text: block.slice(4) };
  if (block.startsWith('## ')) return { type: 'h2', text: block.slice(3), id: slugify(block.slice(3)) };
  if (lines.every((l) => l.startsWith('- '))) return { type: 'ul', items: lines.map((l) => l.slice(2)) };
  if (lines.every((l) => /^\d+\. /.test(l))) return { type: 'ol', items: lines.map((l) => l.replace(/^\d+\. /, '')) };
  if (lines.every((l) => l.startsWith('> '))) return { type: 'quote', text: lines.map((l) => l.slice(2)).join(' ') };
  if (lines.every((l) => l.startsWith('|'))) {
    return { type: 'table', head: row(lines[0]), rows: lines.slice(2).map(row) };
  }
  return { type: 'p', text: lines.join(' ') };
}

function parsePost(file) {
  const slug = file.replace(/\.md$/, '');
  const source = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${file} needs its details between two --- lines`);

  const meta = Object.fromEntries(
    match[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]),
  );
  for (const key of ['title', 'description', 'answer', 'category', 'date']) {
    if (!meta[key]) throw new Error(`content/blog/${file} is missing "${key}"`);
  }

  // Everything after "## FAQ" is question headings, each followed by its answer.
  const [body, faqText = ''] = match[2].split(/^## FAQ$/m);
  const blocks = body.trim().split(/\n{2,}/).map(parseBlock);
  const faqs = faqText
    .split(/^### /m)
    .slice(1)
    .map((f) => {
      const [q, ...a] = f.trim().split('\n');
      const answer = a.join(' ').trim();
      return { q, answer, a: plain(answer) };
    });

  const words = plain(match[2]).split(/\s+/).length;

  return {
    author: 'Prem Mishra',
    ...meta,
    slug,
    path: `/blog/${slug}`,
    order: Number(meta.order || 0),
    blocks,
    faqs,
    words,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

// Newest first. Articles from the same day follow their "order" number.
export const posts = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .map(parsePost)
  .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);

export const getPost = (slug) => posts.find((p) => p.slug === slug);

export const relatedPosts = (post) => [
  ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
  ...posts.filter((p) => p.category !== post.category),
].slice(0, 3);

export const formatDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
