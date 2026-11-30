import ServicePage from '@/components/ServicePage';
import { pageMetadata } from '@/lib/metadata';
import { serviceSchema } from '@/lib/site';

const path = '/launch-videos';
const description =
  'Launch videos for startups and founders. Aventera Media handles the idea, script, storyboard, motion design, sound and final cuts for your product launch.';

export const metadata = pageMetadata({
  path,
  title: 'Launch Video Production for Startups | Aventera Media',
  description,
});

export default function LaunchVideosPage() {
  return (
    <ServicePage
      schema={serviceSchema({ path, name: 'Launch Video Production', description })}
      eyebrow="Launch"
      title="Launch films people talk about"
      intro="Got a product launch or a big new feature coming up? We script, board and animate the film that introduces it, with original creative direction and motion design made to stand apart in a crowded feed."
      highlights={[
        { title: 'Story first', text: 'A clear message before any visuals' },
        { title: 'Planned shot by shot', text: 'See the plan before we produce it' },
        { title: 'Ready to post', text: 'Cut for the places you launch' },
      ]}
      film={{
        src: '/videos/launch-teaser.mp4',
        poster: '/videos/posters/launch-teaser.jpg',
        label: 'Minfluence launch teaser, 1:45',
      }}
      approach={{
        title: 'If it could be anyone’s video, it isn’t yours.',
        points: [
          {
            icon: 'repeat',
            title: 'The sameness trap',
            text: 'Feeds are packed with launches that borrow the same look and the same lines. They get a polite like, then blend into each other and disappear.',
          },
          {
            icon: 'spark',
            title: 'Start with meaning',
            text: 'We ask what should change in a viewer’s mind by the end. That answer becomes the spine of the film, and every scene has to serve it.',
          },
          {
            icon: 'person',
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
          { icon: 'target', title: 'Concept', text: 'A few possible angles, narrowed to the one with the strongest pull, plus a visual direction to match.' },
          { icon: 'pen', title: 'Scriptwriting', text: 'Lean, spoken-style writing that earns attention early and never wanders off the point.' },
          { icon: 'frames', title: 'Storyboard & shotlist', text: 'The film on paper first, so you can react to the plan while changes are still easy.' },
          { icon: 'layers', title: 'Motion & product visuals', text: 'Your product brought to life with design and animation created for this film.' },
          { icon: 'sound', title: 'Music & sound', text: 'A track that sets the mood, effects that add weight, and a balanced mix.' },
          { icon: 'export', title: 'Versions to share', text: 'The main film along with edits shaped for the places you plan to post it.' },
        ],
      }}
      scrollSteps={{
        title: 'From first call to lift-off',
        text: 'A clear path, with your input before every big decision.',
        items: [
          { title: 'Talk it through', art: 'talk', text: 'We learn about your product, your audience and your date, then agree on what the film has to achieve.' },
          { title: 'Put it on paper', art: 'board', text: 'Script, storyboard and shotlist come together here, and we refine them with your feedback.' },
          { title: 'Bring it to life', art: 'motion', text: 'Visuals, motion, music and sound turn the plan into a film, with a review along the way.' },
          { title: 'Shape every version', art: 'formats', text: 'We finish the main film and prepare the edits you’ll share across your channels.' },
        ],
        result: { title: 'You take off', art: 'liftoff' },
      }}
      faqText="Quick answers to what founders usually want to know."
      faqs={[
        {
          q: 'Is a launch video right for us?',
          a: 'If seeing your product makes it click faster than reading about it, a film will earn its place. If your news fits comfortably in one sentence and an image, a simple post may do the job, and we’ll tell you so.',
        },
        {
          q: 'What separates a strong launch film from a forgettable one?',
          a: 'Focus. A strong film commits to a single message, opens on something worth watching and ends while people still want more. It also has a character that no other company could borrow.',
        },
        {
          q: 'How soon can we have ours?',
          a: 'It depends on the length and style of the film. Bring your date to the first call and we’ll map out a realistic schedule, or be upfront if it’s too tight.',
        },
        {
          q: 'How is pricing decided?',
          a: 'Scope, style and length shape the cost. Once we understand what you’re launching, we’ll send a quote that fits the project.',
        },
        {
          q: 'Should the founder appear on camera?',
          a: 'It’s a great choice when your story and credibility are a big part of why people will care. When the product speaks best for itself, motion and product visuals can carry the film. We’ll help you choose.',
        },
        {
          q: 'We’re early and not public yet. Can we still work together?',
          a: 'Yes. Designs, prototypes or a private build give us enough to start shaping the story.',
        },
      ]}
      cta={{
        title: 'Let’s make your launch land.',
        text: 'Book a 30-minute call. Tell us what you’re launching, and we’ll share how we’d tell the story.',
      }}
    />
  );
}
