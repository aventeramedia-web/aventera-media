import VideoSlot, { visibleVideos } from './VideoSlot';

// Vertical (9:16) clips in a row, with three supporting cards below.
export default function Shorts({ title, text, videos, points }) {
  const visible = visibleVideos(videos);
  if (visible.length === 0) return null;

  return (
    <section id="shorts" className="relative bg-black pb-24 md:pb-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <span className="text-sm font-medium uppercase tracking-widest text-redBright">Shorts</span>
          <h2 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
            {title}
          </h2>
          <p className="font-sub tracking-normal mx-auto mt-4 max-w-xl text-lg text-paper/65">{text}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {visible.map((v) => (
            <div key={v.title} className="w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)]">
              <VideoSlot video={v} vertical className="aspect-[9/16]" />
            </div>
          ))}
        </div>

        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {points.map((p) => (
            <li key={p.title} className="rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black px-5 py-6 text-center">
              <h3 className="text-lg font-heading font-normal tracking-[-0.025em] text-paper">{p.title}</h3>
              <p className="mt-1 text-sm text-paper/60">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
