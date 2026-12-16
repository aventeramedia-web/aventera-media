'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BlobBackground from './BlobBackground';

const services = [
  {
    eyebrow: 'Grow',
    name: 'Podcasting',
    desc: 'We handle end-to-end podcast production and turn every episode into weeks of distributable content.',
    bullets: ['Podcast editing & mixing', 'Multi-platform repurposing', 'Distribution strategy'],
    image: '/work/podcasting-moon.jpg',
    href: '/podcasting',
  },
  {
    eyebrow: 'Launch',
    name: 'Launch Videos',
    desc: 'We script, storyboard and produce launch films that make founders and products impossible to ignore.',
    bullets: ['Ideation & scripting', 'Storyboard & shotlist', 'Full video production'],
    image: '/work/launch-rocket.jpg',
    href: '/launch-videos',
  },
];

function CardThumb({ eyebrow, image, alt }) {
  return (
    <div className="relative flex h-48 items-end md:h-56 lg:h-72 overflow-hidden rounded-xl bg-black">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <span className="absolute left-4 top-4 rounded-lg border border-paper/25 bg-redBright/10 px-3 py-1.5 text-xs font-semibold text-paper shadow-lg shadow-black/20 backdrop-blur-md [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">
        {eyebrow}
      </span>
      <span
        aria-hidden="true"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 bg-black/40 text-paper backdrop-blur-sm transition-colors duration-300 group-hover:border-redBright group-hover:bg-redBright group-focus-visible:bg-redBright"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M5 13 13 5M6.5 5H13v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}

function SpotlightCard({ href, label, children }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--spot-x', `${x}px`);
    card.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <Link
      href={href}
      aria-label={label}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black p-5 transition-colors md:p-6 lg:p-7 hover:border-paper/25"
    >
      {/* spotlight glow layer, follows cursor via CSS vars set on mousemove */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,65,65,0.05), transparent 70%)',
        }}
      />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </Link>
  );
}

export default function Services() {
  return (
    <section id="services" className="dot-grid relative overflow-hidden bg-charcoal py-24 md:py-32">
      <BlobBackground tone="dark" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-redBright">Services</span>
          <h2 className="mt-3 text-5xl font-heading font-normal tracking-[-0.025em] text-paper md:text-6xl">
            What we do
          </h2>
          <p className="font-sub tracking-normal mx-auto mt-4 max-w-xl text-lg text-paper/65">
            Two ways we help founders, podcasters and experts launch, grow
            and scale their content.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((s) => (
            <SpotlightCard key={s.name} href={s.href} label={`${s.name}: learn more`}>
              <CardThumb eyebrow={s.eyebrow} image={s.image} alt={s.name} />

              <h3 className="mt-6 text-2xl lg:text-3xl font-heading font-normal tracking-[-0.025em] text-paper">
                {s.name}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed lg:text-[17px] text-paper/60">
                {s.desc}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-paper/10 pt-5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-paper/70 lg:text-base">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-redBright" />
                    {b}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
