import VideoSlot, { visibleVideos } from './VideoSlot';

// One large video with the rest in a row below.
export default function Portfolio({ title, text, videos }) {
  const visible = visibleVideos(videos);
  if (visible.length === 0) return null;

  return (
    <section id="portfolio" className="relative bg-black py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <span className="text-sm font-medium uppercase tracking-widest text-redBright">Portfolio</span>
          <h2 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
            {title}
          </h2>
          <p className="font-sub tracking-normal mx-auto mt-4 max-w-xl text-lg text-paper/65">{text}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
          {visible.map((v) => (
            <VideoSlot key={v.title} video={v} className={`aspect-video ${v === videos[0] ? 'sm:col-span-2' : ''}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
