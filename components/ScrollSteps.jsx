'use client';

import { useEffect, useRef, useState } from 'react';
import StepArt from './StepArt';

// On tall desktop screens the section pins and scrolling moves through the
// steps (see .scroll-steps in globals.css). Elsewhere the steps are tapped.
export default function ScrollSteps({ title, text, items, result }) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const stages = [...items, result];
  const last = stages.length - 1;

  // Pixels of scroll available while pinned; 0 when the section isn't pinned.
  const pinnedDistance = () => {
    const el = sectionRef.current;
    return el ? Math.max(0, el.offsetHeight - el.firstElementChild.offsetHeight) : 0;
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = pinnedDistance();
      if (!distance) return;
      const progress = -sectionRef.current.getBoundingClientRect().top / distance;
      setActive(Math.min(last, Math.max(0, Math.floor(progress * stages.length))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [last, stages.length]);

  const select = (i) => {
    const distance = pinnedDistance();
    if (!distance) {
      setActive(i);
      return;
    }
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / stages.length) * distance });
  };

  return (
    <section ref={sectionRef} className="scroll-steps relative bg-black">
      <div className="scroll-steps-pin dot-grid flex flex-col justify-center py-24">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-redBright">How we do it</span>
            <h2 className="mt-3 text-balance text-4xl font-heading font-normal leading-[1.1] tracking-[-0.025em] text-paper md:text-5xl">
              {title}
            </h2>
            <p className="font-sub tracking-normal mx-auto mt-4 max-w-xl text-lg text-paper/65">{text}</p>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-14">
            <div>
              <ol>
                {items.map((s, i) => {
                  const on = active === i;
                  return (
                    <li key={s.title} className="border-b border-paper/10">
                      <button
                        type="button"
                        onClick={() => select(i)}
                        aria-expanded={on}
                        className={`grid w-full grid-cols-[2.5rem_1fr] items-baseline py-4 text-left transition-colors duration-300 md:grid-cols-[3.5rem_1fr] ${
                          on ? 'text-paper' : 'text-paper/45 hover:text-paper/75'
                        }`}
                      >
                        <span className={`text-sm font-medium ${on ? 'text-redBright' : ''}`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xl font-heading font-normal tracking-[-0.025em]">{s.title}</span>
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                          on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <p className="overflow-hidden pl-10 text-[15px] leading-relaxed text-paper/65 md:pl-14">
                          {s.text}
                          <span className="block h-5" />
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <button
                type="button"
                onClick={() => select(last)}
                className={`mt-5 flex w-full items-center gap-4 rounded-2xl border px-6 py-5 text-left transition-colors duration-300 ${
                  active === last ? 'border-redBright/60 bg-redBright/10' : 'border-paper/10 bg-[#0c0b0b]'
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-redBright/40 bg-redBright/15 text-redBright">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="m3 8.5 3.2 3.2L13 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-lg font-heading font-normal tracking-[-0.025em] text-paper">{result.title}</span>
              </button>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto aspect-square w-full max-w-[400px] overflow-hidden rounded-2xl border border-paper/10 bg-black"
            >
              <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(circle at 50% 48%, rgba(255,65,65,0.85) 0%, rgba(204,2,2,0.55) 24%, rgba(92,0,0,0.25) 42%, transparent 60%)' }}
              />
              {stages.map((s, i) => (
                <div
                  key={s.title}
                  className={`absolute inset-0 p-6 transition-all duration-500 ${
                    active === i ? 'translate-y-0 opacity-100' : `opacity-0 ${i < active ? '-translate-y-6' : 'translate-y-6'}`
                  }`}
                >
                  <span className="text-3xl font-heading font-normal tracking-[-0.025em] text-paper/90">
                    {i === last ? '✓' : String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute left-1/2 top-[48%] h-[56%] w-[60%] -translate-x-1/2 -translate-y-1/2">
                    <StepArt name={s.art} />
                  </div>
                  <span className="absolute bottom-12 left-6 text-2xl font-heading font-normal tracking-[-0.025em] text-paper">
                    {s.title}
                  </span>
                </div>
              ))}
              <div className="absolute bottom-6 left-6 flex gap-1.5">
                {stages.map((s, i) => (
                  <span
                    key={s.title}
                    className={`h-1 rounded-full transition-all duration-300 ${active === i ? 'w-6 bg-paper' : 'w-1.5 bg-paper/35'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
