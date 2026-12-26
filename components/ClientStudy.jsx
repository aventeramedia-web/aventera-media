import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import JsonLd from '@/components/JsonLd';
import StudyHero from '@/components/StudyHero';
import StudySteps from '@/components/StudySteps';
import YouTubeVideo from '@/components/YouTubeVideo';
import { pageSchema, youtubeVideo } from '@/lib/site';

// A short case study: results card, one playable video, links to each piece, and how it was made.
export default function ClientStudy({ path, client, logo, tagline, cover, note, value, label, facts, video, work, reels, steps }) {
  return (
    <main>
      <JsonLd
        data={pageSchema({
          path,
          name: `${client} case study`,
          type: 'WebPage',
          parent: { name: 'Clients', path: '/casestudies' },
          videos: [youtubeVideo({ id: video.id, name: video.title, description: video.description, uploadDate: video.uploadDate })],
        })}
      />
      <Header />
      <StudyHero
        name={client}
        logo={logo}
        tagline={tagline}
        photo={{ offset: 'md:mt-6', shortFade: true, ...cover }}
        title={`${client} × Aventera`}
        note={note}
        value={value}
        label={label}
        facts={facts}
      />

      <section className="bg-black py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className="text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-4xl">The work</h2>
          <div className={`mt-10 grid items-center gap-10 lg:gap-14 ${video.vertical ? 'md:grid-cols-[minmax(0,320px)_1fr]' : 'lg:grid-cols-[3fr_2fr]'}`}>
            <YouTubeVideo
              id={video.id}
              title={video.title}
              vertical={video.vertical}
              className={`w-full rounded-2xl border border-paper/10 bg-black ${video.vertical ? 'mx-auto aspect-[9/16] max-w-[320px]' : 'aspect-video'}`}
            />
            <ul className="divide-y divide-paper/10 border-y border-paper/10">
              {work.map((w) => (
                <li key={w.href} className="flex items-center justify-between gap-4 py-5">
                  <div>
                    <p className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{w.views} views</p>
                    <p className="mt-1 text-[15px] leading-snug text-paper/70">{w.title}</p>
                    <p className="mt-1 text-sm text-paper/60">{w.type}</p>
                  </div>
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch: ${w.title}`}
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-paper/20 px-5 text-sm text-paper transition-colors hover:border-paper/50 hover:bg-paper/10"
                  >
                    Watch <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {reels && (
        <section className="bg-charcoal py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-6 md:px-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-paper/10 pb-6">
              <h2 className="text-3xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-4xl">Reels</h2>
              <p className="text-base text-paper/60">{reels.note}</p>
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2">
              {reels.items.map((r) => (
                <li key={r.id} className="mx-auto w-full max-w-[400px]">
                  {/* Instagram's player is a 4:5 video plus a fixed-height header and footer. */}
                  <div className="relative overflow-hidden rounded-2xl bg-white pb-[calc(125%+168px)]">
                    <iframe
                      src={`https://www.instagram.com/reel/${r.id}/embed/`}
                      title={`Instagram reel: ${r.title}`}
                      loading="lazy"
                      scrolling="no"
                      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <p className="mt-5 text-2xl font-heading font-normal tracking-[-0.025em] text-paper">{r.views} views</p>
                  <p className="mt-1 text-[15px] leading-snug text-paper/70">{r.title}</p>
                  <a
                    href={`https://www.instagram.com/reel/${r.id}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch on Instagram: ${r.title}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-5 text-sm text-paper transition-colors hover:border-paper/50 hover:bg-paper/10"
                  >
                    Instagram <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <StudySteps steps={steps} photo={{ src: cover.src, position: cover.stepsPosition }} />
      <CTA title="Want this for your show?" text="Book a 30-minute call. We’ll look at your show and tell you exactly where we’d start." />
      <Footer />
    </main>
  );
}
