import Image from 'next/image';
import GlassCard, { BigValue, Facts } from './GlassCard';
import PhotoTop from './PhotoTop';

// The top of a case study: client logo (or name), photo and results card.
export default function StudyHero({ logo, name, tagline, photo, title, note, value, valueClass, label, facts }) {
  return (
    <PhotoTop
      back={{ href: '/casestudies', label: 'All clients' }}
      photo={photo}
      head={
        <>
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
            <h1 className="text-balance text-5xl font-heading font-semibold leading-[1.08] tracking-[-0.025em] text-paper md:text-6xl">
              {name}
              <span className="text-redBright">.</span>
            </h1>
          )}
          <p className="mx-auto mt-5 max-w-xl text-balance font-sub text-lg leading-relaxed tracking-normal text-paper/75 md:text-xl">
            {tagline}
          </p>
        </>
      }
    >
      <GlassCard title={title} note={note}>
        <BigValue value={value} label={label} className={valueClass} />
        <Facts items={facts} />
      </GlassCard>
    </PhotoTop>
  );
}
