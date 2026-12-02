import Globe from './Globe';

const tags = ['Podcasting', 'Launch Videos'];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-black pb-20 pt-14 diagonal-cut-b md:pb-28 md:pt-20">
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
            'linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0.1) 100%),' +
            'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-[1.1fr_1fr] md:gap-8 md:px-10">
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
            <span className="block whitespace-nowrap">Be impossible</span>{' '}
            <span className="block whitespace-nowrap">to scroll past<span className="text-redBright">.</span></span>
          </h1>

          <p className="font-sub tracking-normal mx-auto mt-8 max-w-md text-lg leading-relaxed text-paper/70 md:mx-0">
            From launch to growth and beyond, we turn your story into
            momentum that lasts.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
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

          <ul className="mt-12 flex flex-wrap justify-center gap-3 md:justify-start">
            {tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-paper/15 px-4 py-2 text-sm text-paper/70"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center md:justify-end">
          <Globe size={480} />
        </div>
      </div>
    </section>
  );
}
