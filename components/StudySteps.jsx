'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import CyborgScreen from './CyborgScreen';

const SECONDS = 5;

const icons = {
  find: 'M4 10v4M8 7v10M12 4v16M16 8v8M20 10.500v3',
  hook: 'M5 7V5h14v2M12 5v14M9.500 19h5',
  edit: 'M8 3.500h8a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H8A1.500 1.500 0 0 1 6.500 19V5A1.500 1.500 0 0 1 8 3.500ZM9.500 15.500h5M10.500 18h3',
  post: 'M12 15V4M8 8l4-4 4 4M5 14v5h14v-5',
  grow: 'M4 18l5-6 4 3 7-9M15 6h5v5',
};

// Where each step's panel floats over the photo. Phones and desktops share the same percentages.
const spots = [
  'left-[4%] top-[12%] w-[27%] [transform:perspective(700px)_rotateY(16deg)]',
  'right-[5%] top-[7%] w-[25%] [transform:perspective(700px)_rotateY(-16deg)]',
  'left-[9%] top-[55%] w-[24%] [transform:perspective(700px)_rotateY(16deg)]',
  'right-[3%] top-[48%] w-[28%] [transform:perspective(700px)_rotateY(-16deg)]',
  'left-[39%] top-[72%] w-[24%]',
];

const empty = [
  'left-[33%] top-[2%] w-[14%]',
  'left-[0%] top-[40%] w-[11%]',
  'right-[0%] top-[33%] w-[12%]',
  'right-[27%] top-[84%] w-[13%]',
  'left-[22%] top-[86%] w-[13%]',
];

// With `frames` (one drawing per step) the photo becomes a screen that changes with the steps.
export default function StudySteps({ heading = 'How we work', steps, photo, frames }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);
  const running = auto && seen && !held;

  useEffect(() => {
    setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.3 });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => setActive((n) => (n + 1) % steps.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [running, active, steps.length]);

  // The steps wait while someone is reading them.
  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: (e) => setHeld(!frames || e.target.matches(':focus-visible')),
    onBlur: () => setHeld(false),
  };

  return (
    <section ref={ref} className="overflow-hidden bg-black py-16 md:py-24">
      <div
        className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-12"
        {...(!frames && hold)}
      >
        <div {...(frames && hold)}>
          <h2 className="text-balance text-3xl font-heading font-semibold leading-[1.1] tracking-[-0.02em] text-paper md:text-4xl">
            {heading}
          </h2>
          <ol className="mt-8 md:mt-10">
            {steps.map((s, i) => {
              const open = i === active;
              return (
                <li key={s.title}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => {
                        setActive(i);
                        if (!frames) setAuto(false);
                      }}
                      className={`w-full py-3 text-left text-xl font-heading font-semibold tracking-[-0.02em] transition-colors duration-500 md:text-2xl ${
                        open ? 'text-paper' : 'text-paper/50 hover:text-paper/80'
                      }`}
                    >
                      <span className={open ? 'text-redBright' : ''}>{String(i + 1).padStart(2, '0')}</span>
                      <span className="ml-4">{s.title}</span>
                    </button>
                  </h3>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="min-h-0 overflow-hidden text-[17px] leading-relaxed text-paper/70">
                      <span className="block min-h-[6.5rem] max-w-md pb-4">{s.text}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {frames ? (
          <CyborgScreen frames={frames} icons={steps.map((s) => icons[s.icon])} active={active} running={running} seconds={SECONDS} onPick={setActive} />
        ) : (
          <div aria-hidden="true">
            <div className="relative aspect-[5/4]">
              <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_72%)]">
                <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className={`object-cover brightness-[.6] saturate-[.7] ${photo.position || ''}`} />
              </div>
              {empty.map((spot) => (
                <div key={spot} className={`absolute aspect-[16/10] rounded-md border border-paper/10 bg-paper/[.03] ${spot}`} />
              ))}
              {steps.map((s, i) => {
                const on = i === active;
                return (
                  <div key={s.title} className={`absolute aspect-[16/10] ${spots[i]}`}>
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-lg border backdrop-blur-sm transition duration-700 ${
                        on
                          ? 'scale-110 border-redBright bg-black/60 text-paper shadow-[0_0_40px_rgba(255,59,48,.45)]'
                          : 'border-paper/20 bg-black/30 text-paper/35'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-1/2 w-1/2">
                        <path d={icons[s.icon]} />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mx-auto mt-8 h-0.5 w-40 overflow-hidden rounded-full bg-paper/15">
              <div
                className="h-full origin-left rounded-full bg-redBright transition-transform duration-700"
                style={{ transform: `scaleX(${(active + 1) / steps.length})` }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
