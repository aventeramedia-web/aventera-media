'use client';

import { useState } from 'react';

// Shows the thumbnail first and loads YouTube's player only after a click.
export default function YouTubeVideo({ id, title, vertical, className }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={className}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play: ${title}`}
      className={`group relative block overflow-hidden ${className}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/${vertical ? 'oar2' : 'maxresdefault'}.jpg`}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/0" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-paper backdrop-blur-sm transition-colors group-hover:bg-redBright md:h-16 md:w-16">
        <svg width="22" height="22" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 2.5v11l10-5.5-10-5.5Z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}
