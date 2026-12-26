import Link from 'next/link';
import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/metadata';
import { serviceSchema, youtubeVideo } from '@/lib/site';

const path = '/podcasting';
const description =
  'Podcast production for founders, startups and VCs: editing, mixing, short-form clips for every platform and a distribution strategy, all handled by Aventera Media.';

export const metadata = pageMetadata({
  path,
  title: 'Podcast Production & Repurposing | Aventera Media',
  description,
});

const faqs = [
  {
    q: 'What does Aventera Media’s podcast service include?',
    a: 'We edit and mix the full episode, cut the strongest moments into short clips for YouTube, Instagram, X and LinkedIn, and plan what gets published where and when. You record the conversation and send it over.',
  },
  {
    q: 'How much does podcast production cost?',
    a: 'Our quote depends on how often you publish, how long your episodes are and how much repurposing you need. For planning, published market prices for full-service video podcasts run from about $5,000 to $15,000 or more a month, and editing alone costs less. See our [podcast cost guide](/blog/how-much-does-podcast-production-cost).',
  },
  {
    q: 'What results have you had with podcasts?',
    a: 'We edit, package and distribute New Economies, which grew from 11K to 45K YouTube subscribers. Its LinkedIn posts reached 332K members in 28 days. The [full case study](/casestudies/new-economies) shows how.',
  },
  {
    q: 'Who do you make podcasts for?',
    a: 'Founders, startups, VCs and experts, mostly in tech. A good fit is a show with useful conversations that aren’t reaching enough people yet.',
  },
  {
    q: 'I haven’t started my show yet. Can you help?',
    a: 'Yes. Book a call and we’ll talk through the format, the setup and what to record first. Our guide on [how to start a video podcast](/blog/how-to-start-a-podcast-for-a-tech-company) is a good place to begin.',
  },
  {
    q: 'Do you work with audio-only podcasts?',
    a: 'We do. If you also film your episodes, we’ll have more material to repurpose across social platforms.',
  },
  {
    q: 'Can you use episodes I’ve already published?',
    a: 'Yes. A back catalogue is often full of moments that never got the attention they deserved, and we can cut new clips from it.',
  },
];

const videos = [
  youtubeVideo({
    id: 'PANK9oqj6M0',
    name: 'Cold Calling Is Dead: The Reality of Cold Calls in 2026',
    description: 'A podcast episode about cold calling in 2026, from Aventera Media’s podcast portfolio.',
    uploadDate: '2025-12-17T08:00:43-08:00',
    duration: 'PT14M3S',
  }),
  youtubeVideo({
    id: 'BIFTD650Ca4',
    name: 'How Flora Fertility Raised $5M to Build a New Category',
    description: 'A podcast conversation about raising $5M to build a new category, from Aventera Media’s podcast portfolio.',
    uploadDate: '2026-08-04T09:30:04-07:00',
    duration: 'PT75M39S',
  }),
];

export default function PodcastingPage() {
  return (
    <ServicePage
      schema={serviceSchema({ path, name: 'Podcast Production', description, audience: 'Startups, founders and venture capital firms', faqs, videos })}
      title="You talk. We handle the rest"
      intro="Record the conversation and hand it over. We edit it, mix it and turn every episode into weeks of content your audience will actually see."
      photo={{
        src: '/case-studies/new-economies/hero.jpg',
        alt: 'Ollie Forsyth, host of New Economies, at the table in the podcast studio',
        position: 'object-[45%_0%]',
        stepsPosition: 'object-[45%_0%]',
      }}
      card={{
        title: 'New Economies × Aventera',
        note: (
          <Link href="/casestudies/new-economies" className="transition-colors hover:text-paper">
            See how →
          </Link>
        ),
        value: (
          <>
            11K <span className="text-redBright">→</span> 45K
          </>
        ),
        valueClass: 'whitespace-nowrap text-[2.75rem] md:text-8xl',
        label: 'YouTube subscribers',
      }}
      highlights={[
        { label: 'Studio-grade post-production', value: 'Clean episodes' },
        { label: 'Reels, Shorts, X, LinkedIn', value: 'Made for every platform' },
        { label: 'What goes where, and when', value: 'A clear plan' },
      ]}
      portfolio={{
        title: 'Podcasting at its best',
        text: 'A look at the conversations we’ve shaped.',
        // Each slot takes either youtube: '<video id>' or src and poster. The first is the large one.
        videos: [
          { title: 'Podcast video 1', src: '', poster: '' },
          { title: 'Cold Calling Is Dead: The Reality of Cold Calls in 2026', youtube: 'PANK9oqj6M0' },
          { title: 'How Flora Fertility Raised $5M to Build a New Category', youtube: 'BIFTD650Ca4' },
        ],
      }}
      shorts={{
        title: 'Small clips, big reach',
        text: 'Your best moments, cut vertical and made to be shared.',
        videos: [
          { title: 'Short 1', youtube: '2FRzj3pd4cg' },
          { title: 'If we’re wrong, then it might be the end of Menlo', youtube: 'ySVSiLtXRec' },
          { title: 'Ask Any Founder Who Actually Wired Them Money', youtube: 'SGWOnbONLsA' },
          { title: 'Fiverr’s CEO Explains Its Purpose In The AI Era', youtube: '-gHmEV0unT0' },
        ],
        points: [
          { title: 'Picked with care', text: 'Only the moments worth sharing' },
          { title: 'Made to fit', text: 'Sized and captioned for every feed' },
          { title: 'Hooked early', text: 'The strongest beat always comes first' },
        ],
      }}
      steps={{
        title: 'One recording. Weeks of reach.',
        items: [
          { title: 'Share the recording', icon: 'post', text: 'Send us the raw recording along with any notes, links and brand assets.' },
          { title: 'Shape the episode', icon: 'find', text: 'We edit and mix the full episode, then send it over for your feedback.' },
          { title: 'Cut the clips', icon: 'edit', text: 'The strongest moments become standalone content made for each platform.' },
          { title: 'Publish with a plan', icon: 'grow', text: 'Everything is mapped to a schedule, so one recording keeps working for weeks.' },
        ],
      }}
      faqs={faqs}
      cta={{
        title: 'Let’s make the next recording count.',
        text: 'Book a 30-minute call. We’ll look at what you’ve got and tell you exactly where we’d start.',
      }}
    />
  );
}
