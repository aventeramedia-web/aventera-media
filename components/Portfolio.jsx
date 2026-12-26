import VideoSlot, { visibleVideos } from './VideoSlot';
import { heading } from './ui';

// One large video with the rest in a row below.
export default function Portfolio({ title, text, videos }) {
  const visible = visibleVideos(videos);
  if (visible.length === 0) return null;

  return (
    <section id="portfolio" className="bg-charcoal py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className={heading}>{title}</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-paper/70">{text}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:gap-6">
          {visible.map((v) => (
            <VideoSlot key={v.title} video={v} className={`aspect-video ${v === videos[0] ? 'sm:col-span-2' : ''}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
