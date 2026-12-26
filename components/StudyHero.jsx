import Image from 'next/image';
import Link from 'next/link';

// The top of a case study: client logo (or name), a wide photo fading into black, and a glass results card over it.
export default function StudyHero({ logo, name, tagline, photo, title, note, value, valueClass = 'text-7xl md:text-9xl', label, facts }) {
  return (
    <section id="top" className="relative overflow-hidden bg-black pt-12 md:pt-14">
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <Link href="/casestudies" className="text-sm text-paper/60 transition-colors hover:text-paper">
          ← All clients
        </Link>
        <div className="mx-auto mt-8 max-w-3xl text-center md:mt-4">
          {logo ? (
            <h1>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                priority
                className={`mx-auto h-auto w-full ${logo.className || 'max-w-[220px] md:max-w-[320px]'}`}
              />
            </h1>
          ) : (
            <h1 className="text-balance text-5xl font-heading font-normal leading-[1.08] tracking-[-0.025em] text-paper md:text-7xl">
              {name}
              <span className="text-redBright">.</span>
            </h1>
          )}
          <p className="mx-auto mt-5 max-w-xl text-balance font-sub text-lg leading-relaxed tracking-normal text-paper/75 md:text-xl">
            {tagline}
          </p>
        </div>
      </div>

      <div className={`relative mx-auto mt-6 aspect-[4/3] max-w-[1440px] md:aspect-[16/9] ${photo.offset || 'md:-mt-4'}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="(min-width: 768px) 960px, 100vw"
          className={`object-cover ${photo.position || 'object-top'}`}
        />
        <div
          className={`absolute -inset-px ${
            photo.shortFade
              ? 'bg-[linear-gradient(to_bottom,#000_0%,transparent_9%,transparent_50%,#000_100%)]'
              : 'bg-[linear-gradient(to_bottom,#000_0%,transparent_22%,transparent_50%,#000_100%)]'
          }`}
        />
        <div className="absolute -inset-px hidden bg-[linear-gradient(to_right,#000_0%,transparent_14%,transparent_86%,#000_100%)] md:block" />
      </div>

      <div className="relative z-10 mx-auto -mt-16 max-w-5xl px-6 md:mt-[max(-21vw,-300px)] md:px-10">
        <div className="rounded-3xl border border-paper/15 bg-black/55 p-4 shadow-2xl backdrop-blur-xl md:p-6">
          <div className="flex items-center justify-between gap-4 px-2 pb-4 md:pb-5">
            <p className="text-base text-paper md:text-lg">{title}</p>
            {note && <p className="text-sm text-paper/60">{note}</p>}
          </div>
          <div className="overflow-hidden rounded-2xl border border-paper/15">
            <div className="px-5 py-7 text-center md:py-9">
              <p className={`font-heading font-normal leading-none tracking-[-0.04em] text-paper ${valueClass}`}>{value}</p>
              <p className="mt-3 text-base text-paper/70">{label}</p>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-paper/15 border-t border-paper/15">
              {facts.map((f) => (
                <div key={f.label} className="px-3 py-4 md:px-6 md:py-5">
                  <dt className="text-xs text-paper/60 md:text-sm">{f.label}</dt>
                  <dd className="mt-1 text-sm text-paper md:text-lg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
