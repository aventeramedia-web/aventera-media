import VideoSlot, { visibleVideos } from './VideoSlot';
import { heading } from './ui';

// Vertical (9:16) clips in a row, with three short points below.
export default function Shorts({ title, text, videos, points }) {
  const visible = visibleVideos(videos);
  if (visible.length === 0) return null;

  return (
    <section id="shorts" className="bg-charcoal py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className={heading}>{title}</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/70">{text}</p>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {visible.map((v) => (
            <VideoSlot key={v.title} video={v} vertical className="aspect-[9/16]" />
          ))}
        </div>
        <ul className="mt-10 grid divide-y divide-paper/10 border-y border-paper/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {points.map((p) => (
            <li key={p.title} className="py-5 md:px-6 md:first:pl-0">
              <h3 className="text-lg leading-snug text-paper">{p.title}</h3>
              <p className="mt-1 text-[15px] text-paper/70">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
