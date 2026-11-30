import Link from 'next/link';

const link = 'text-paper underline decoration-redBright/60 underline-offset-4 transition-colors hover:text-redBright';

export default function About() {
  return (
    <section id="about" className="relative bg-gradient-to-b from-charcoal to-black py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <span className="text-sm font-medium uppercase tracking-widest text-redBright">About us</span>
        <h2 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
          The storytelling engine for startups, founders and VCs
        </h2>
        <p className="mx-auto mt-6 max-w-2xl font-sub text-lg leading-relaxed tracking-normal text-paper/70">
          Aventera Media helps ambitious teams get seen and remembered. We script, storyboard and produce{' '}
          <Link href="/launch-videos" className={link}>
            launch videos
          </Link>{' '}
          for new products and big announcements. And with our{' '}
          <Link href="/podcasting" className={link}>
            podcast production
          </Link>
          , one conversation becomes a polished episode, short clips for every platform and a clear plan for
          sharing them.
        </p>
      </div>
    </section>
  );
}
