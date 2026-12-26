import Link from 'next/link';
import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/metadata';
import { launchFilm, serviceSchema } from '@/lib/site';

const path = '/launch-videos';
const description =
  'Launch videos for startups and founders. Aventera Media handles the idea, script, storyboard, motion design, sound and final cuts for your product launch.';

export const metadata = pageMetadata({
  path,
  title: 'Launch Video Production for Startups | Aventera Media',
  description,
});

const faqs = [
  {
    q: 'What does Aventera Media include in a launch video?',
    a: 'Everything from idea to final file: the concept, script, storyboard and shotlist, motion and product visuals, music and sound, and edits shaped for the places you plan to post. One team carries it the whole way.',
  },
  {
    q: 'How much does a launch video cost?',
    a: 'We quote each film on its scope, style and length. For planning, published market prices run from about $1,500–$5,000 with a freelancer to $10,000–$25,000 with a specialist studio, and $40,000 or more with a premium agency. Our [launch video cost guide](/blog/how-much-does-a-launch-video-cost) explains what each budget buys.',
  },
  {
    q: 'How long does it take to make a launch video?',
    a: 'Three to six weeks is common for a launch film, depending on its length and style. Bring your date to the first call and we’ll map out a realistic schedule, or tell you if it’s too tight.',
  },
  {
    q: 'How long should a launch video be?',
    a: 'Between 30 seconds and two minutes suits most launches. The film we made for [Minfluence](/casestudies/minfluence) runs 1:45, because it introduces a new idea and walks through the whole product.',
  },
];

const videos = [launchFilm];

export default function LaunchVideosPage() {
  return (
    <ServicePage
      schema={serviceSchema({ path, name: 'Launch Video Production', description, audience: 'Startups, founders and tech companies', faqs, videos })}
      title="Launch films people talk about"
      intro="We script, storyboard and animate the film that introduces your product, made to stand apart in a crowded feed."
      photo={{ src: '/work/launch-rocket.jpg', alt: 'A rocket lifting off through the clouds', position: 'object-[50%_30%]' }}
      topCard={{
        title: 'Minfluence × Aventera',
        note: (
          <Link href="/casestudies/minfluence" className="transition-colors hover:text-paper">
            See how →
          </Link>
        ),
        film: {
          src: '/videos/launch-teaser.mp4',
          poster: '/videos/posters/launch-teaser.jpg',
          label: 'Minfluence launch teaser, 1:45',
        },
      }}
      steps={{
        title: 'From first call to lift-off',
        frames: [
          { scene: 'talk', target: [34, 52] },
          { scene: 'storyboard', target: [50, 48], box: [66, 60] },
          { scene: 'motion', target: [50, 45], box: [44, 68] },
          { scene: 'versions', target: [79.7, 43.2], box: [19, 28] },
        ],
        items: [
          { title: 'Talk it through', icon: 'find', text: 'We learn about your product, your audience and your date, then agree on what the film has to achieve.' },
          { title: 'Put it on paper', icon: 'hook', text: 'Script, storyboard and shotlist come together here, and we refine them with your feedback.' },
          { title: 'Bring it to life', icon: 'edit', text: 'Visuals, motion, music and sound turn the plan into a film, with a review along the way.' },
          { title: 'Shape every version', icon: 'post', text: 'We finish the main film and prepare the edits you’ll share across your channels.' },
        ],
      }}
      faqs={faqs}
      cta={{
        title: 'Let’s make your launch land.',
        text: 'Book a 30-minute call. Tell us what you’re launching, and we’ll share how we’d tell the story.',
      }}
    />
  );
}
