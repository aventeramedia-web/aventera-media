import Image from 'next/image';
import Link from 'next/link';

// The top of every page: a heading, a wide photo (or other media) fading into black, and a card over it.
export default function PhotoTop({ back, head, photo = {}, media, overlap = 'md:mt-[max(-21vw,-300px)]', children }) {
  return (
    <section id="top" className="relative overflow-hidden bg-black pb-14 pt-28 md:pb-20 md:pt-32">
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {back && (
          <Link href={back.href} className="text-sm text-paper/60 transition-colors hover:text-paper">
            ← {back.label}
          </Link>
        )}
        <div className={`mx-auto max-w-4xl text-center ${back ? 'mt-8 md:mt-4' : 'mt-2 md:mt-6'}`}>{head}</div>
      </div>

      <div
        className={`relative mx-auto mt-6 ${photo.frame || 'aspect-[4/3] max-w-[1440px] md:aspect-[16/9]'} ${photo.offset || 'md:-mt-4'}`}
      >
        {media || (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(min-width: 768px) 960px, 100vw"
            className={`object-cover ${photo.position || 'object-top'}`}
          />
        )}
        <div
          className={`pointer-events-none absolute -inset-px ${
            photo.shortFade
              ? 'bg-[linear-gradient(to_bottom,#000_0%,transparent_9%,transparent_50%,#000_100%)]'
              : 'bg-[linear-gradient(to_bottom,#000_0%,transparent_22%,transparent_50%,#000_100%)]'
          }`}
        />
        <div className="pointer-events-none absolute -inset-px hidden bg-[linear-gradient(to_right,#000_0%,transparent_14%,transparent_86%,#000_100%)] md:block" />
      </div>

      <div className={`relative z-10 mx-auto -mt-16 max-w-5xl px-6 md:px-10 ${overlap}`}>{children}</div>
    </section>
  );
}
