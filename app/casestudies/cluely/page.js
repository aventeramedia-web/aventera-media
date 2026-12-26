import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import StudyClips from '@/components/StudyClips';
import StudyHero from '@/components/StudyHero';
import StudySteps from '@/components/StudySteps';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/casestudies/cluely';
const description = 'How Aventera Media turned long Cluely conversations into short clips that brought 20M+ views across all platforms in 2025.';

export const metadata = pageMetadata({ path, title: 'Cluely Clipping Case Study | Aventera Media', description });

const img = '/case-studies/cluely';

const steps = [
  { icon: 'find', title: 'Find the moment', text: 'We go through the long videos and mark the bold claims, big numbers and stories people will share.' },
  { icon: 'hook', title: 'Write the hook', text: 'Each clip opens with one clear line on screen, so people know why to stay.' },
  { icon: 'edit', title: 'Edit for the phone', text: 'Vertical framing, tight cuts and big captions that work with the sound off.' },
  { icon: 'post', title: 'Post everywhere', text: 'One conversation becomes many clips, posted across every platform.' },
  { icon: 'grow', title: 'Make more of what works', text: 'We look at which hooks and topics hold attention, then build the next clips around them.' },
];

const clips = [
  { src: `${img}/clip-job.jpg`, hook: 'The secret way to finding a job', why: 'Opens with a promise' },
  { src: `${img}/clip-vibe-coded.jpg`, hook: 'How he vibe coded his $120M startup', why: 'Puts the number up front' },
  { src: `${img}/clip-company.jpg`, hook: 'How he built a $120 million company', why: 'One big claim, kept short' },
];

const facts = [
  { label: 'Service', value: 'Clipping' },
  { label: 'Format', value: 'Short clips' },
  { label: 'Posted on', value: 'All platforms' },
];

export default function CluelyPage() {
  return (
    <main>
      <JsonLd
        data={pageSchema({
          path,
          name: 'Cluely case study',
          type: 'WebPage',
          parent: { name: 'Clients', path: '/casestudies' },
        })}
      />
      <Header />

      <StudyHero
        logo={{ src: '/logos/cluely.png', alt: 'Cluely', width: 458, height: 120 }}
        tagline="Long conversations, cut into clips that stop the scroll."
        photo={{ src: `${img}/cover.jpg`, alt: 'Three members of the Cluely team at a table' }}
        title="Cluely × Aventera"
        note="2025"
        value={
          <>
            20M<span className="text-redBright">+</span>
          </>
        }
        label="total views"
        facts={facts}
      />

      <StudyClips clips={clips} />

      <StudySteps heading="How we brought 20M+ views" steps={steps} photo={{ src: `${img}/cover.jpg`, position: 'object-top' }} />

      <CTA title="Got hours of footage?" text="Book a 30-minute call. We’ll show you the clips hiding in it." />
      <Footer />
    </main>
  );
}
