import Image from 'next/image';

const logos = [
  { src: '/logos/new-economies.png', alt: 'New Economies', w: 884, h: 120 },
  { src: '/logos/reach-accelerate.png', alt: 'Reach Accelerate', w: 274, h: 120 },
  { src: '/logos/cluely.png', alt: 'Cluely', w: 458, h: 120 },
  { src: '/logos/figuring-out-media.png', alt: 'Figuring Out Media', w: 475, h: 120 },
  { src: '/logos/partner-4.png', alt: 'Minfluence', w: 737, h: 120 },
];

export default function Marquee() {
  const loop = [...logos, ...logos];

  return (
    // Sits on the hero video. The edges fade out instead of ending on a hard line.
    <div
      className="mx-auto max-w-6xl overflow-hidden"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
      }}
    >
      <div className="flex w-max animate-[scroll_32s_linear_infinite] items-center gap-16 motion-reduce:animate-none">
        {[...loop, ...loop].map((logo, i) => (
          <span key={i} className="flex h-7 shrink-0 items-center opacity-80 grayscale transition-opacity duration-300 hover:opacity-100 md:h-8">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.w}
              height={logo.h}
              // moving logos never look "about to be seen", so lazy loading leaves gaps
              loading="eager"
              className="h-full w-auto object-contain"
            />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
