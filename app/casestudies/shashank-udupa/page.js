import ClientStudy from '@/components/ClientStudy';
import { pageMetadata } from '@/lib/metadata';

const path = '/casestudies/shashank-udupa';
const description = 'How Aventera Media made a hook-first trailer for Shashank Udupa’s long-form finance episode, now at 93K+ views.';

export const metadata = pageMetadata({ path, title: 'Shashank Udupa Case Study | Aventera Media', description });

export default function ShashankUdupaPage() {
  return (
    <ClientStudy
      path={path}
      client="Shashank Udupa"
      tagline="A hook-first trailer for a long-form finance episode."
      logo={{ src: '/logos/shashank-udupa.png', alt: 'Shashank Udupa', width: 720, height: 335, className: 'max-w-[200px] md:max-w-[260px]' }}
      cover={{
        src: '/case-studies/shashank-udupa/hero.jpg',
        alt: 'Shashank Udupa at the podcast microphone',
        position: 'object-[40%_0%]',
        stepsPosition: 'object-center',
        offset: 'md:-mt-4',
        shortFade: false,
      }}
      note="2025"
      value={
        <>
          93K<span className="text-redBright">+</span>
        </>
      }
      label="views on the episode"
      facts={[
        { label: 'Service', value: 'Podcasting' },
        { label: 'Likes', value: '2.3K+' },
        { label: 'Platform', value: 'YouTube' },
      ]}
      video={{
        id: 'IxPH2TVZ9RM',
        title: 'Ishmohit Arora on India’s Next 3 Mega Themes',
        description: 'A Shashank Udupa episode with Ishmohit Arora. Aventera Media made the trailer.',
        uploadDate: '2025-11-02T03:30:07-08:00',
      }}
      work={[
        { views: '93.4K', title: 'India’s Next 3 Mega Themes with Ishmohit Arora', type: 'Trailer, views on the YouTube episode', href: 'https://youtu.be/IxPH2TVZ9RM' },
      ]}
      steps={[
        { icon: 'find', title: 'Find the big claims', text: 'We go through the full episode and mark the lines a viewer would want explained.' },
        { icon: 'hook', title: 'Open with the hook', text: 'The strongest line comes first, before any introduction.' },
        { icon: 'edit', title: 'Keep it tight', text: 'Quick cuts and clear text make a complex finance topic easy to follow.' },
        { icon: 'grow', title: 'Leave a question open', text: 'The trailer ends before the answer, so people keep watching.' },
      ]}
    />
  );
}
