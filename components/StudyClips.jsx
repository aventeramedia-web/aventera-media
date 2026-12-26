import ClipCard from '@/components/ClipCard';

// Clip stills with their hooks, and views where we have them. Shows nothing until a study has clips.
export default function StudyClips({ heading = 'The clips', clips }) {
  if (!clips.length) return null;
  return (
    <section className="bg-black py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className="text-balance text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-4xl">{heading}</h2>
        <ul className={`mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 ${clips.length === 2 ? 'max-w-3xl' : 'lg:grid-cols-3'}`}>
          {clips.map((c) => (
            <li key={c.src}>
              <ClipCard src={c.src} hook={c.hook} href={c.href} />
              {c.views && <p className="mt-5 text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{c.views}</p>}
              <p className={`${c.views ? 'mt-1' : 'mt-5'} text-lg font-heading font-normal leading-snug tracking-[-0.02em] text-paper`}>{c.hook}</p>
              <p className="mt-1 text-sm text-paper/60">{c.why}</p>
              {c.href && (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch on YouTube: ${c.hook}, ${c.views}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-5 text-sm text-paper transition-colors hover:border-paper/50 hover:bg-paper/10"
                >
                  Watch <span aria-hidden="true">↗</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
