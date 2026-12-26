// Client video on the left, their words on the right.
export default function Testimonial({ className = '' }) {
  return (
    <figure
      className={`mx-auto grid max-w-3xl items-center gap-8 rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-5 text-left sm:grid-cols-[240px_1fr] md:gap-12 md:p-8 ${className}`}
    >
      <video
        src="/videos/new-economies-testimonial.mp4"
        poster="/videos/posters/new-economies-testimonial.jpg"
        controls
        playsInline
        preload="none"
        aria-label="Video testimonial from New Economies, 30 seconds"
        className="mx-auto aspect-[9/16] w-full max-w-[240px] rounded-xl border border-paper/10 bg-black object-cover"
      >
        <track kind="captions" src="/videos/new-economies-testimonial.vtt" srcLang="en" label="English" default />
      </video>
      <div>
        <blockquote className="text-balance text-2xl font-heading font-semibold leading-snug tracking-[-0.02em] text-paper md:text-3xl">
          “We’ve been working with Prem for quite a few months now… and it’s been awesome.”
        </blockquote>
        <figcaption className="mt-6">
          <img src="/logos/new-economies.png" alt="New Economies" width="884" height="120" loading="lazy" className="-ml-3 h-auto w-40 max-w-none" />
        </figcaption>
      </div>
    </figure>
  );
}
