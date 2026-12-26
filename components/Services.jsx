'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { heading } from './ui';
import ViralPost from './ViralPost';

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

const bars = [7, 9, 12, 6, 4, 11, 5, 8, 13, 15, 14, 12, 4, 7, 9, 6, 5, 9, 13, 15, 10, 4, 9, 7, 8, 5, 12, 8];

// The sound wave that sits where the photo meets the card.
function SoundWave() {
  return (
    <div aria-hidden="true" className="absolute bottom-0 left-1/2 flex h-12 -translate-x-1/2 items-center gap-[5px] rounded-full border border-paper/15 bg-black px-6 md:h-14 md:px-7">
      {bars.map((h, i) => (
        <span
          key={i}
          className="sound-bar w-[3px] shrink-0 rounded-full bg-redBright"
          style={{ height: `${h * 1.8}px`, animationDelay: `${-((i * 5) % 13) * 0.11}s`, animationDuration: `${0.7 + ((i * 3) % 5) * 0.12}s` }}
        />
      ))}
    </div>
  );
}

function CardThumb({ eyebrow, image, alt, children }) {
  return (
    <div className="relative h-[25.5rem]">
      <div className="absolute inset-x-0 bottom-6 top-0 overflow-hidden [mask-image:linear-gradient(#000_60%,transparent)]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover brightness-90 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <span className="absolute left-5 top-5 rounded-lg border border-paper/25 bg-black/30 px-3 py-1.5 text-xs font-semibold text-paper shadow-lg shadow-black/20 backdrop-blur-md [text-shadow:0_1px_3px_rgba(0,0,0,0.6)] md:left-7 md:top-7">
        {eyebrow}
      </span>
      {children}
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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-paper/10 bg-gradient-to-b from-[#171514] to-black"
    >
      {/* spotlight glow layer, follows cursor via CSS vars set on mousemove */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,65,65,0.09), transparent 70%)',
        }}
      />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </Link>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-charcoal py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12">
          <p className="text-[15px] font-medium text-redBright">Services</p>
          <h2 className={`${heading} mt-1`}>What we do</h2>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-paper/70">
            Two ways we help founders, podcasters and experts launch, grow and scale their content.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {services.map((s) => (
            <SpotlightCard key={s.name} href={s.href} label={`${s.name}: learn more`}>
              <CardThumb eyebrow={s.eyebrow} image={s.image} alt={s.name}>
                {s.href === '/podcasting' ? <SoundWave /> : <ViralPost />}
              </CardThumb>

              <div className="flex flex-1 flex-col px-5 pb-6 pt-7 md:px-7 md:pb-7">
                <h3 className="text-2xl font-heading font-semibold tracking-[-0.025em] text-paper md:text-[1.75rem]">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-paper/75">{s.desc}</p>
                <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                  <ul className="flex flex-wrap gap-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="rounded-full border border-paper/15 bg-paper/[.06] px-3 py-1.5 text-[13px] text-paper/80">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-redBright to-wine text-paper transition group-hover:brightness-125"
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M5 13 13 5M6.5 5H13v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
