import BlobBackground from './BlobBackground';

// Simple centred page header used by About, Contact and Careers.
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-16 pt-16 md:pb-24 md:pt-24">
      <BlobBackground tone="dark" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10">
        <span className="inline-block rounded-lg border border-paper/20 bg-paper/5 px-3 py-1.5 text-xs font-semibold text-paper/80">
          {eyebrow}
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-balance text-4xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper sm:text-5xl md:text-6xl">
          {title}
          <span className="text-redBright">.</span>
        </h1>
        {intro && (
          <p className="mx-auto mt-6 max-w-2xl font-sub text-lg leading-relaxed tracking-normal text-paper/70">{intro}</p>
        )}
        {children}
      </div>
    </section>
  );
}
