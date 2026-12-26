import { calendly, outlineButton, primaryButton } from './ui';
import Marquee from './Marquee';
import { site } from '@/lib/site';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black pb-10 pt-28 md:pb-14">
      {/* Muted looping background video. The poster shows while it loads, and
          instead of the video for visitors who prefer reduced motion. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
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
      {/* darkens the video so the headline stays readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 50%, rgba(0,0,0,0.35) 0%, transparent 100%),' +
            'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 content-center gap-8 px-6 md:grid-cols-[3fr_1fr] md:items-center md:px-10">
        <div>
          <h1 className="text-[2.6rem] font-heading font-semibold leading-none tracking-[-0.03em] text-paper sm:text-6xl lg:text-7xl">
            <span className="block whitespace-nowrap">Be impossible</span>{' '}
            <span className="block whitespace-nowrap">
              to scroll past<span className="text-redBright">.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-[17px] leading-relaxed text-paper/85">{site.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={calendly} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              Book a call
            </a>
            <a href="mailto:contact@aventeramedia.in" className={outlineButton}>
              Email Us
            </a>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[17px] font-medium text-paper md:block md:divide-y md:divide-paper/20 md:border-y md:border-paper/20 md:text-lg">
          {['Podcasts', 'Distribution', 'Launch videos'].map((s) => (
            <li key={s} className="flex items-center gap-2.5 md:py-3">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-redBright" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 md:mt-4">
        <Marquee />
      </div>
    </section>
  );
}
