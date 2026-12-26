import ClientStudy from '@/components/ClientStudy';
import { pageMetadata } from '@/lib/metadata';

const path = '/casestudies/the-anatomy-of-a-dream';
const description = 'How Aventera Media made a short for The Anatomy of a Dream podcast that reached 73K+ views on YouTube.';

export const metadata = pageMetadata({ path, title: 'The Anatomy of a Dream Case Study | Aventera Media', description });

export default function AnatomyOfADreamPage() {
  return (
    <ClientStudy
      path={path}
      client="The Anatomy of a Dream"
      tagline="Short-form that makes founders stop scrolling."
      logo={{ src: '/logos/the-anatomy-of-a-dream.png', alt: 'The Anatomy of a Dream', width: 720, height: 229, className: 'max-w-[200px] md:max-w-[270px]' }}
      cover={{
        src: '/case-studies/the-anatomy-of-a-dream/hero.jpg',
        alt: 'The host of The Anatomy of a Dream listening to a guest across the table',
        position: 'object-[60%_0%]',
        stepsPosition: 'object-center',
        offset: 'md:-mt-4',
        shortFade: false,
      }}
      note="2026"
      value={
        <>
          73K<span className="text-redBright">+</span>
        </>
      }
      label="views on one short"
      facts={[
        { label: 'Service', value: 'Podcasting' },
        { label: 'Likes', value: '1.1K+' },
        { label: 'Platform', value: 'YouTube' },
      ]}
      video={{
        id: 'm-XbbsN-7Fo',
        vertical: true,
        title: 'Why Going Viral Didn’t Make Them Money',
        description: 'A short from The Anatomy of a Dream podcast, made by Aventera Media.',
        uploadDate: '2026-11-26T07:51:53-08:00',
      }}
      work={[
        { views: '73.2K', title: 'Why Going Viral Didn’t Make Them Money', type: 'Short on YouTube', href: 'https://youtube.com/shorts/m-XbbsN-7Fo' },
      ]}
      steps={[
        { icon: 'find', title: 'Find the moment', text: 'We look for the one story in the episode that makes sense without the rest.' },
        { icon: 'hook', title: 'Start with the surprise', text: 'The short opens on the unexpected part, so founders want the reason.' },
        { icon: 'edit', title: 'Edit for the phone', text: 'Vertical framing, tight cuts and clean captions that work with the sound off.' },
        { icon: 'grow', title: 'End on the lesson', text: 'It finishes with something a founder can use or send to a friend.' },
      ]}
    />
  );
}
