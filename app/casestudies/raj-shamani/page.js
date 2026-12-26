import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import StudyClips from '@/components/StudyClips';
import StudyHero from '@/components/StudyHero';
import StudySteps from '@/components/StudySteps';
import { pageMetadata } from '@/lib/metadata';
import { pageSchema } from '@/lib/site';

const path = '/casestudies/raj-shamani';
const description = 'How Aventera Media turned long Raj Shamani podcast episodes into 9,034 short clips that brought 15M+ views.';

export const metadata = pageMetadata({ path, title: 'Raj Shamani Clipping Case Study | Aventera Media', description });

const img = '/case-studies/raj-shamani';
const cover = `${img}/cover.jpg`;

const facts = [
  { label: 'Service', value: 'Clipping' },
  { label: 'Total clips', value: '9,034' },
  { label: 'Show', value: 'Figuring Out' },
];

// YouTube counts, December 27, 2026: 3,006,195 and 1,893,607.
const clips = [
  { src: `${img}/clip-calm.jpg`, href: 'https://www.youtube.com/shorts/oH17eLyl8bg', views: '3M views', hook: 'The most dangerous people can stay calm', why: 'Eight seconds, with one bright word at a time' },
  { src: `${img}/clip-dangerous.jpg`, href: 'https://www.youtube.com/shorts/nooj5YOsQ_4', views: '1.8M+ views', hook: 'The most dangerous people can stay calm', why: 'Same line, with a darker look and bolder captions' },
];

const steps = [
  { icon: 'find', title: 'Find the moment', text: 'We go through the full episode and mark the stories, lessons and strong opinions people will share.' },
  { icon: 'hook', title: 'Write the hook', text: 'Each clip opens with one clear line on screen, so people know why to stay.' },
  { icon: 'edit', title: 'Edit for the phone', text: 'Vertical framing, tight cuts and big captions that work with the sound off.' },
  { icon: 'post', title: 'Post the clips', text: 'One long episode becomes many short clips, each made to stand on its own.' },
  { icon: 'grow', title: 'Make more of what works', text: 'We look at which hooks and topics hold attention, then build the next clips around them.' },
];

export default function RajShamaniPage() {
  return (
    <main>
      <JsonLd
        data={pageSchema({
          path,
          name: 'Raj Shamani case study',
          type: 'WebPage',
          parent: { name: 'Clients', path: '/casestudies' },
        })}
      />
      <Header />
      <StudyHero
        logo={{ src: '/logos/figuring-out-media.png', alt: 'Raj Shamani, Figuring Out', width: 475, height: 120 }}
        tagline="Long podcast episodes, cut into clips people finish."
        photo={{ src: cover, alt: 'A speaker at the microphone on the Figuring Out podcast set' }}
        title="Raj Shamani × Aventera"
        value={
          <>
            15M<span className="text-redBright">+</span>
          </>
        }
        label="total views"
        facts={facts}
      />
      <StudyClips heading="Top performing clips" clips={clips} />
      <StudySteps heading="How we brought 15M+ views" steps={steps} photo={{ src: cover, position: 'object-[62%_0%]' }} />
      <CTA title="Got hours of footage?" text="Book a 30-minute call. We’ll show you the clips hiding in it." />
      <Footer />
    </main>
  );
}
