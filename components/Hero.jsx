import Link from 'next/link';
import GlassCard, { Facts } from './GlassCard';
import Marquee from './Marquee';
import PhotoTop from './PhotoTop';
import { calendly, outlineButton, primaryButton } from './ui';

const results = [
  { label: 'New Economies', value: '11K → 45K subscribers' },
  { label: 'Not Alone', value: '663K+ views' },
  { label: 'Shashank Udupa', value: '93K+ views' },
];

export default function Hero() {
  return (
    <PhotoTop
      photo={{ offset: 'md:-mt-10' }}
      head={
        <>
          <h1 className="text-[2.6rem] font-heading font-normal leading-[1.05] tracking-[-0.025em] text-paper sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block whitespace-nowrap">Be impossible</span>{' '}
            <span className="block whitespace-nowrap">
              to scroll past<span className="text-redBright">.</span>
            </span>
          </h1>
          <p className="mx-auto mt-6 text-balance font-sub text-lg tracking-normal text-paper/85">
            Podcast <span className="text-redBright">·</span> Distribution <span className="hidden text-redBright sm:inline">·</span>{' '}
            <span className="block sm:inline-block">Launch videos for tech companies</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={calendly} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              Book a call
            </a>
            <a href="mailto:contact@aventeramedia.in" className={outlineButton}>
              Email Us
            </a>
          </div>
        </>
      }
      // Muted looping video. The poster shows while it loads, and instead of it for visitors who prefer reduced motion.
      media={
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/hero/city-night-poster.jpg)' }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero/city-night-poster.jpg"
            className="h-full w-full object-cover motion-reduce:hidden"
          >
            <source src="/hero/city-night-640.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/hero/city-night-1280.mp4" type="video/mp4" />
          </video>
        </div>
      }
    >
      <GlassCard
        title="Who we work with"
        note={
          <Link href="/casestudies" className="transition-colors hover:text-paper">
            See all clients →
          </Link>
        }
      >
        <div className="py-8 md:py-10">
          <Marquee />
        </div>
        <Facts items={results} stack />
      </GlassCard>
    </PhotoTop>
  );
}
