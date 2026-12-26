import ClientStudy from '@/components/ClientStudy';
import { pageMetadata } from '@/lib/metadata';

const path = '/casestudies/not-alone';
const description = 'How Aventera Media makes trailers and reels for Not Alone, Valeria Lipovetsky’s interview show, with 663K+ views across four pieces.';

export const metadata = pageMetadata({ path, title: 'Not Alone Case Study | Aventera Media', description });

export default function NotAlonePage() {
  return (
    <ClientStudy
      path={path}
      client="Not Alone"
      tagline="Trailers and reels for Valeria Lipovetsky’s interview show."
      logo={{ src: '/logos/not-alone.svg', alt: 'Not Alone', width: 591, height: 144 }}
      cover={{
        src: '/case-studies/not-alone/hero.jpg',
        alt: 'The host of Not Alone speaking into the show’s microphone',
        position: 'object-[45%_0%]',
        stepsPosition: 'object-[42%_50%]',
        offset: 'md:-mt-4',
        shortFade: false,
      }}
      note="2026"
      value={
        <>
          663K<span className="text-redBright">+</span>
        </>
      }
      label="views across four pieces"
      facts={[
        { label: 'Service', value: 'Podcasting' },
        { label: 'Biggest reel', value: '333K views' },
        { label: 'YouTube channel', value: '1.75M subscribers' },
      ]}
      video={{
        id: 'm-RkxmPfqOU',
        title: 'What 15 Years of Real Housewives Did to My Marriage | Heather Dubrow',
        description: 'A Not Alone episode with Heather Dubrow. Aventera Media made the trailer.',
        uploadDate: '2026-11-25T05:00:19-08:00',
      }}
      work={[
        { views: '22.7K', title: 'Heather Dubrow', type: 'Trailer, views on the YouTube episode', href: 'https://youtu.be/m-RkxmPfqOU' },
        { views: '12.7K', title: 'The Protein Mistake Most Women Make', type: 'Trailer, views on the YouTube episode', href: 'https://youtu.be/NqNP76Fgk4M' },
      ]}
      reels={{
        note: '630K views across two reels',
        items: [
          { id: 'DgKsqGwxPPf', views: '333K', title: 'The Truth About Life Behind Reality TV' },
          { id: 'DgVGbv9REeO', views: '297K', title: 'Why the Best School Isn’t Always the Best Choice' },
        ],
      }}
      steps={[
        { icon: 'find', title: 'Find the moments', text: 'We go through the full conversation and mark the honest, surprising lines people will share.' },
        { icon: 'grow', title: 'Build the trailer', text: 'The strongest lines go first, so the first minute gives people a reason to stay.' },
        { icon: 'edit', title: 'Cut the reels', text: 'One clear idea per reel, framed vertical with captions.' },
        { icon: 'hook', title: 'Lead with the hook', text: 'Every piece opens on the line that makes people stop scrolling.' },
      ]}
    />
  );
}
