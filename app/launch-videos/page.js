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
  {
    q: 'Is a launch video right for us?',
    a: 'If seeing your product makes it click faster than reading about it, a film will earn its place. If your news fits comfortably in one sentence and an image, a simple post may do the job, and we’ll tell you so.',
  },
  {
    q: 'Should the founder appear on camera?',
    a: 'It’s a great choice when your story and credibility are a big part of why people will care. When the product speaks best for itself, motion and product visuals can carry the film. We’ll help you choose.',
  },
  {
    q: 'We’re early and not public yet. Can we still work together?',
    a: 'Yes. Designs, prototypes or a private build give us enough to start shaping the story.',
  },
];

const videos = [launchFilm];

export default function LaunchVideosPage() {
  return (
    <ServicePage
      schema={serviceSchema({ path, name: 'Launch Video Production', description, audience: 'Startups, founders and tech companies', faqs, videos })}
      title="Launch films people talk about"
      intro="Got a product launch or a big new feature coming up? We script, board and animate the film that introduces it, with original creative direction and motion design made to stand apart in a crowded feed."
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
      highlights={[
        { label: 'A clear message before any visuals', value: 'Story first' },
        { label: 'See the plan before we produce it', value: 'Planned shot by shot' },
        { label: 'Cut for the places you launch', value: 'Ready to post' },
      ]}
      approach={{
        title: 'If it could be anyone’s video, it isn’t yours.',
        points: [
          {
            title: 'The sameness trap',
            text: 'Feeds are packed with launches that borrow the same look and the same lines. They get a polite like, then blend into each other and disappear.',
          },
          {
            title: 'Start with meaning',
            text: 'We ask what should change in a viewer’s mind by the end. That answer becomes the spine of the film, and every scene has to serve it.',
          },
          {
            title: 'Unmistakably you',
            text: 'Your screens, your language and your personality shape the visuals and sound, so people recognise you before the logo appears.',
          },
        ],
      }}
      audience={{
        title: 'A good fit if you’re…',
        items: [
          'An AI or SaaS team with a release on the calendar',
          'Building something people only understand once they see it',
          'Putting a technical product in front of developers',
          'Returning with a new name, look or direction',
          'Opening up a category nobody has a word for yet',
          'A founder who wants to share the news personally',
        ],
      }}
      included={{
        title: 'Everything your launch film needs',
        text: 'One team carries it the whole way, so nothing gets lost between hands.',
        items: [
          { title: 'Concept', text: 'A few possible angles, narrowed to the one with the strongest pull, plus a visual direction to match.' },
          { title: 'Scriptwriting', text: 'Lean, spoken-style writing that earns attention early and never wanders off the point.' },
          { title: 'Storyboard & shotlist', text: 'The film on paper first, so you can react to the plan while changes are still easy.' },
          { title: 'Motion & product visuals', text: 'Your product brought to life with design and animation created for this film.' },
          { title: 'Music & sound', text: 'A track that sets the mood, effects that add weight, and a balanced mix.' },
          { title: 'Versions to share', text: 'The main film along with edits shaped for the places you plan to post it.' },
        ],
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
      faqText="Quick answers to what founders usually want to know."
      faqs={faqs}
      cta={{
        title: 'Let’s make your launch land.',
        text: 'Book a 30-minute call. Tell us what you’re launching, and we’ll share how we’d tell the story.',
      }}
    />
  );
}
