import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/metadata';
import { serviceSchema } from '@/lib/site';

const path = '/podcasting';
const description =
  'Podcast production for founders, startups and VCs: editing, mixing, short-form clips for every platform and a distribution strategy, all handled by Aventera Media.';

export const metadata = pageMetadata({
  path,
  title: 'Podcast Production & Repurposing | Aventera Media',
  description,
});

export default function PodcastingPage() {
  return (
    <ServicePage
      schema={serviceSchema({ path, name: 'Podcast Production', description })}
      eyebrow="Grow"
      title="You talk. We handle the rest"
      intro="Record the conversation and hand it over. We edit it, mix it and turn every episode into weeks of content your audience will actually see."
      highlights={[
        { title: 'Clean episodes', text: 'Studio-grade post-production' },
        { title: 'Repurposed for every platform', text: 'Reels, Shorts, X, LinkedIn' },
        { title: 'A clear plan', text: 'What goes where, and when' },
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
      scrollSteps={{
        title: 'One recording. Weeks of reach.',
        text: 'You bring the conversation. We turn it into a steady stream of content.',
        items: [
          { title: 'Share the recording', art: 'share', text: 'Send us the raw recording along with any notes, links and brand assets.' },
          { title: 'Shape the episode', art: 'shape', text: 'We edit and mix the full episode, then send it over for your feedback.' },
          { title: 'Cut the clips', art: 'repurpose', text: 'The strongest moments become standalone content made for each platform.' },
          { title: 'Publish with a plan', art: 'publish', text: 'Everything is mapped to a schedule, so one recording keeps working for weeks.' },
        ],
        result: { title: 'Your voice travels further', art: 'result' },
      }}
      faqs={[
        {
          q: 'I haven’t started my show yet. Can you help?',
          a: 'Yes. Book a call and we’ll talk through the format, the setup and what to record first.',
        },
        {
          q: 'Do you work with audio-only podcasts?',
          a: 'We do. If you also film your episodes, we’ll have more material to repurpose across social platforms.',
        },
        {
          q: 'Can you use episodes I’ve already published?',
          a: 'Absolutely. A back catalogue is often full of moments that never got the attention they deserved.',
        },
        {
          q: 'How is pricing decided?',
          a: 'It depends on how often you publish, how long your episodes are and how much repurposing you need. We’ll send a quote after a first call.',
        },
      ]}
      cta={{
        title: 'Let’s make the next recording count.',
        text: 'Book a 30-minute call. We’ll look at what you’ve got and tell you exactly where we’d start.',
      }}
    />
  );
}
