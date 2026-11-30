import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/podcasting',
  title: 'Podcasting — Aventera Media',
  description:
    'End-to-end podcast production: editing and mixing, multi-platform repurposing and distribution strategy.',
});

export default function PodcastingPage() {
  return (
    <ServicePage
      eyebrow="Grow"
      title="You talk. We handle the rest"
      intro="Record the conversation and hand it over. We edit it, mix it and turn every episode into weeks of content your audience will actually see."
      image="/work/podcasting.jpg"
      imageAlt="Two suited goats recording a podcast in a red-lit studio"
      highlights={[
        { title: 'Clean episodes', text: 'Studio-grade post-production' },
        { title: 'Repurposed for every platform', text: 'Reels, Shorts, X, LinkedIn' },
        { title: 'A clear plan', text: 'What goes where, and when' },
      ]}
      portfolio={{
        title: 'Podcasting at its best',
        text: 'A look at the conversations we’ve shaped.',
        // Add src and poster to a slot to show its video. The first slot is the large one.
        videos: [
          { title: 'Podcast video 1', src: '', poster: '' },
          { title: 'Podcast video 2', src: '', poster: '' },
          { title: 'Podcast video 3', src: '', poster: '' },
        ],
      }}
      shorts={{
        title: 'Small clips, big reach',
        text: 'Your best moments, cut vertical and made to be shared.',
        videos: [
          { title: 'Short 1', src: '', poster: '' },
          { title: 'Short 2', src: '', poster: '' },
          { title: 'Short 3', src: '', poster: '' },
          { title: 'Short 4', src: '', poster: '' },
        ],
        points: [
          { title: 'Picked with care', text: 'We listen for the lines that make people stop, then build a clip around each one.' },
          { title: 'Made to fit', text: 'Framed and sized for the place it will be watched, with captions that are easy to read.' },
          { title: 'Hooked early', text: 'Every clip opens on its strongest beat, so viewers have a reason to stay.' },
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
