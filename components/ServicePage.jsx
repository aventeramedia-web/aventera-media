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

// Shared layout for the service pages. Each page passes its own content.
export default function ServicePage({ schema, title, intro, photo, card, highlights, portfolio, shorts, approach, audience, included, steps, faqs, faqText, cta }) {
  return (
    <main>
      <JsonLd data={schema} />
      <Header />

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
        <GlassCard title={card.title} note={card.note}>
          {card.film ? (
            <video
              src={card.film.src}
              poster={card.film.poster}
              controls
              playsInline
              preload="none"
              aria-label={card.film.label}
              className="aspect-video w-full bg-black"
            />
          ) : (
            <BigValue value={card.value} label={card.label} className={card.valueClass} />
          )}
          <Facts items={highlights} stack />
        </GlassCard>
      </PageHero>

      {portfolio && <Portfolio {...portfolio} />}
      {shorts && <Shorts {...shorts} />}

      {approach && (
        <section className="bg-black py-16 md:py-24">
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
                <li key={i.title} className="bg-black p-6 md:p-8">
                  <h3 className="text-xl font-heading font-normal tracking-[-0.025em] text-paper">{i.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-paper/70">{i.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <StudySteps heading={steps.title} steps={steps.items} photo={{ src: photo.src, position: photo.stepsPosition }} />

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className={heading}>Good to know</h2>
            {faqText && <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-paper/70">{faqText}</p>}
            <AskAI label="Another question? Ask AI about us" className="mt-8" />
          </div>
          <div className="divide-y divide-paper/10 border-y border-paper/10">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl font-normal leading-none text-redBright transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 text-[15px] leading-relaxed text-paper/70">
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
