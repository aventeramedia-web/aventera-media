// Open roles. Add a role here and it appears on /careers with its own page.
// Set applyUrl (a form link or a mailto:) to switch its Apply button on.
export const roles = [
  {
    slug: 'podcast-short-form-editor',
    team: 'Podcast post-production',
    title: 'Podcast & Short-Form Editor',
    summary: 'Edit podcast episodes and cut them into short, vertical clips that stop the scroll.',
    applyUrl: '',
    overview:
      'You’ll shape raw recordings into polished episodes and pull out the moments worth sharing. Your edits decide how founders and experts come across to their audience, on the podcast feed and on every social platform.',
    tasks: [
      'Edit full podcast episodes: tighten pacing, remove the drag and keep the personality',
      'Clean up and balance audio so every voice sounds clear and consistent',
      'Find the strongest moments in each episode and cut them into vertical clips',
      'Add captions, simple motion and on-brand titles to short-form videos',
      'Adapt each clip to the platform it will live on, such as Reels, Shorts, X or LinkedIn',
      'Work from feedback and keep projects moving on schedule',
    ],
    requirements: [
      'A portfolio showing podcast edits, short-form clips or both',
      'Confidence with a professional editor such as Premiere Pro, DaVinci Resolve or Final Cut',
      'A good ear for audio and a sharp sense of pacing',
      'An eye for hooks: you know what makes someone stop scrolling',
      'Clear communication and comfort working with feedback',
    ],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Captions'],
  },
];

export const roleBySlug = (slug) => roles.find((r) => r.slug === slug);

// Behind the heading on every careers page. The drawing is small, so its frame is too.
export const careersPhoto = {
  src: '/work/podcasting.jpg',
  alt: 'Drawing of two goats in suits recording a podcast',
  frame: 'aspect-[4/3] max-w-[1000px] md:aspect-[16/9]',
};
