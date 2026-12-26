

import Marquee from './Marquee';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-black pb-10 pt-14 md:pb-14 md:pt-20">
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

      <div className="relative z-10 mx-auto flex min-h-[62vh] max-w-6xl flex-col items-center justify-center px-6 text-center md:min-h-[70vh] md:px-10">
        <div>
          <h1 className="text-3xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block whitespace-nowrap">Be impossible</span>{' '}
            <span className="block whitespace-nowrap">to scroll past<span className="text-redBright">.</span></span>
          </h1>

          <p className="mx-auto mt-8 text-balance font-sub text-lg tracking-normal text-paper/85">
            Podcast <span className="text-redBright">·</span> Distribution <span className="hidden text-redBright sm:inline">·</span>{' '}
            <span className="inline-block">Launch videos for tech companies</span>
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://calendly.com/aventeramedia"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-br from-redBright to-wine px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-transform hover:scale-[1.03]"
            >
              Book a call
            </a>
            <a
              href="mailto:contact@aventeramedia.in"
              className="rounded-full border border-paper/20 px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-colors hover:border-paper/60"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 md:mt-4">
        <Marquee />
      </div>
    </section>
  );
}
