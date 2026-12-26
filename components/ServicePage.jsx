import { Inline } from './ArticleBody';
import AskAI from './AskAI';
import CTA from './CTA';
import Footer from './Footer';
import GlassCard, { BigValue, Facts } from './GlassCard';
import Header from './Header';
import JsonLd from './JsonLd';
import PageHero from './PageHero';
import PointList from './PointList';
import Portfolio from './Portfolio';
import Shorts from './Shorts';
import StudySteps from './StudySteps';
import { calendly, heading, outlineButton, primaryButton } from './ui';

// The plain top, for a page without a photo.
function PlainTop({ eyebrow, title, intro, highlights }) {
  return (
    <section id="top" className="bg-black pb-16 pt-32 md:pb-24 md:pt-44">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-[3fr_2fr] md:items-end md:gap-16">
          <div>
            <p className="text-[15px] font-medium text-redBright">{eyebrow}</p>
            <h1 className="mt-2 text-balance text-4xl font-heading font-semibold leading-[1.05] tracking-[-0.025em] text-paper md:text-6xl">
              {title}
              <span className="text-redBright">.</span>
            </h1>
          </div>
          <p className="text-[17px] leading-relaxed text-paper/75">{intro}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={calendly} target="_blank" rel="noopener noreferrer" className={primaryButton}>
            Book a call
          </a>
          <a href="mailto:contact@aventeramedia.in" className={outlineButton}>
            Email Us
          </a>
        </div>
        <ul className="mt-14 grid divide-y divide-paper/15 rounded-2xl border border-paper/15 bg-[#1a1a1a]/75 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {highlights.map((h) => (
            <li key={h.title} className="p-6">
              <p className="text-lg font-heading font-semibold tracking-[-0.02em] text-paper">{h.title}</p>
              <p className="mt-1 text-sm text-paper/60">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Shared layout for the service pages. Each page passes its own content.
export default function ServicePage({ schema, eyebrow, title, intro, photo, topCard, highlights, portfolio, shorts, approach, audience, included, steps, faqs, faqText, cta }) {
  return (
    <main>
      <JsonLd data={schema} />
      <Header />

      {photo ? (
        <PageHero
          title={title}
          intro={intro}
          photo={photo}
          actions={
            <>
              <a href={calendly} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                Book a call
              </a>
              <a href="mailto:contact@aventeramedia.in" className={outlineButton}>
                Email Us
              </a>
            </>
          }
        >
          <GlassCard title={topCard.title} note={topCard.note}>
            {topCard.film ? (
              <video
                src={topCard.film.src}
                poster={topCard.film.poster}
                controls
                playsInline
                preload="none"
                aria-label={topCard.film.label}
                className="aspect-video w-full bg-black"
              />
            ) : (
              <BigValue value={topCard.value} label={topCard.label} className={topCard.valueClass} />
            )}
            <Facts items={highlights} stack />
          </GlassCard>
        </PageHero>
      ) : (
        <PlainTop eyebrow={eyebrow} title={title} intro={intro} highlights={highlights} />
      )}

      {portfolio && <Portfolio {...portfolio} />}
      {shorts && <Shorts {...shorts} />}

      {approach && (
        <section className="bg-charcoal py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-12 md:px-10 lg:gap-16">
            <PointList title={approach.title} items={approach.points} />
            <PointList title={audience.title} items={audience.items.map((title) => ({ title }))} />
          </div>
        </section>
      )}

      {included && (
        <section className="bg-charcoal py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <h2 className={heading}>{included.title}</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/70">{included.text}</p>
            {/* the gaps show the lighter colour behind, which draws the grid lines */}
            <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
              {included.items.map((i) => (
                <li key={i.title} className="bg-charcoal p-6 md:p-8">
                  <h3 className="text-xl font-heading font-semibold tracking-[-0.025em] text-paper">{i.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper/70">{i.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <StudySteps heading={steps.title} steps={steps.items} frames={steps.frames} />

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className={heading}>Good to know</h2>
            {faqText && <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-paper/70">{faqText}</p>}
            <AskAI label="Another question? Ask AI about us" className="mt-8" />
          </div>
          <div className="space-y-1.5">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl bg-paper/[.045]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 text-left text-base font-medium text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl font-normal leading-none text-redBright transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-paper/70">
                  <Inline text={f.a} />
                </p>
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
