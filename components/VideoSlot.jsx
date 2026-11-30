import YouTubeVideo from './YouTubeVideo';

const isDev = process.env.NODE_ENV === 'development';

// Slots without a video appear only in local development, so visitors never
// see an empty box.
export const visibleVideos = (videos) => (isDev ? videos : videos.filter((v) => v.src || v.youtube));

export default function VideoSlot({ video, vertical, className }) {
  const frame = `w-full rounded-2xl border bg-black ${className}`;

  if (video.youtube) {
    return (
      <YouTubeVideo id={video.youtube} title={video.title} vertical={vertical} className={`${frame} border-paper/10`} />
    );
  }

  if (!video.src) {
    return (
      <div
        className={`${frame} flex flex-col items-center justify-center gap-3 border-dashed border-paper/25 px-3 text-center text-paper/50`}
      >
        <svg width="28" height="28" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 2.5v11l10-5.5-10-5.5Z" fill="currentColor" />
        </svg>
        <span className="text-sm">{video.title} goes here</span>
      </div>
    );
  }

  return (
    <video
      src={video.src}
      poster={video.poster || undefined}
      controls
      playsInline
      preload={video.poster ? 'none' : 'metadata'}
      aria-label={video.title}
      className={`${frame} border-paper/10 object-cover`}
    />
  );
}
