import Image from 'next/image';
import BlobBackground from './BlobBackground';
import CTA from './CTA';
import Footer from './Footer';
import Header from './Header';
import Icon from './Icon';
import Portfolio from './Portfolio';
import ScrollSteps from './ScrollSteps';
import Shorts from './Shorts';

const card = 'rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black';

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
      <span className="text-sm font-medium uppercase tracking-widest text-redBright">{eyebrow}</span>
      <h2 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
        {title}
      </h2>
      {text && <p className="font-sub tracking-normal mx-auto mt-4 max-w-xl text-lg text-paper/65">{text}</p>}
    </div>
  );
}

// Shared layout for the service pages. Each page passes its own content.
export default function ServicePage({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  highlights,
  film,
  portfolio,
  shorts,
  scrollSteps,
  approach,
  audience,
  included,
  faqs,
  faqText,
  cta,
}) {
  return (
    <main>
      <Header />

      <section id="top" className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black pb-20 pt-16 md:pb-28 md:pt-24">
        <BlobBackground tone="dark" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-10">
          <span className="inline-block rounded-full bg-gradient-to-br from-redBright to-wine px-3 py-1 text-xs font-semibold text-paper">
            {eyebrow}
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-balance text-4xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
            <span className="text-redBright">.</span>
          </h1>
          <p className="font-sub tracking-normal mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">{intro}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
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

          {film ? (
            <video
              src={film.src}
              poster={film.poster}
              controls
              playsInline
              preload="none"
              aria-label={film.label}
              className="mt-14 aspect-video w-full rounded-2xl border border-paper/10 bg-black"
            />
          ) : (
            <div className="relative mt-14 aspect-video overflow-hidden rounded-2xl border border-paper/10">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 944px"
                className="object-cover"
              />
            </div>
          )}

          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {highlights.map((h) => (
              <li key={h.title} className={`${card} px-5 py-6`}>
                <p className="text-lg font-heading font-normal tracking-[-0.025em] text-paper">{h.title}</p>
                <p className="mt-1 text-sm text-paper/60">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {portfolio && <Portfolio {...portfolio} />}

      {shorts && <Shorts {...shorts} />}

      {approach && (
        <section className="dot-grid relative overflow-hidden bg-charcoal py-24 md:py-32">
          <BlobBackground tone="dark" />
          <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
            <SectionHeading eyebrow="Our approach" title={approach.title} />
            <div className={`${card} grid divide-y divide-paper/10 md:grid-cols-3 md:divide-x md:divide-y-0`}>
              {approach.points.map((p) => (
                <div key={p.title} className="p-7 md:p-8">
                  <Icon name={p.icon} />
                  <h3 className="mt-5 text-xl font-heading font-normal tracking-[-0.025em] text-paper">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{p.text}</p>
                </div>
              ))}
            </div>

            <div className={`${card} mt-5 grid gap-8 p-7 md:grid-cols-[1fr_2fr] md:p-10`}>
              <h3 className="text-2xl font-heading font-normal leading-tight tracking-[-0.025em] text-paper">{audience.title}</h3>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {audience.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-paper/70">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-1 shrink-0 text-redBright">
                      <path d="m3 8.5 3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {included && (
        <section className="relative overflow-hidden bg-gradient-to-b from-charcoal to-black py-24 md:py-32">
          <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
            <SectionHeading eyebrow="What you get" title={included.title} text={included.text} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {included.items.map((i) => (
                <div key={i.title} className={`${card} p-7 transition-colors hover:border-redBright/40`}>
                  <Icon name={i.icon} />
                  <h3 className="mt-5 text-xl font-heading font-normal tracking-[-0.025em] text-paper">{i.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper/65">{i.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {scrollSteps && <ScrollSteps {...scrollSteps} />}

      <section className="relative bg-gradient-to-b from-black to-charcoal py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <SectionHeading eyebrow="FAQ" title="Good to know" text={faqText} />
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className={`${card} group px-6`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[17px] font-medium text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-2xl font-normal leading-none text-redBright transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 text-[15px] leading-relaxed text-paper/65">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA title={cta.title} text={cta.text} />
      <Footer />
    </main>
  );
}
