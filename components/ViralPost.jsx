'use client';

import { useEffect, useRef, useState } from 'react';

const CLIMB = 6500; // the numbers climb, then rest at the top before starting over
const REST = 3000;

// The post is an example, not a client's result, so it carries a stand-in name.
const totals = { views: 2400000, replies: 1800, reposts: 9600, likes: 48000 };

const short = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}K`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(Math.round(n));
};

const heart = 'M12 20s-7-4.4-7-9.600A3.900 3.900 0 0 1 12 8a3.900 3.900 0 0 1 7 2.400C19 15.600 12 20 12 20Z';
const repost = 'M7 7h9a2 2 0 0 1 2 2v7m0 0 2.500-2.500M18 16l-2.500-2.500M17 17H8a2 2 0 0 1-2-2V8m0 0L3.500 10.500M6 8l2.500 2.500';
const reply = 'M5 6.500h14v9.500h-8L7 19.500V16H5Z';

const actions = [
  { key: 'replies', d: reply },
  { key: 'reposts', d: repost, on: 0.35 },
  { key: 'likes', d: heart, on: 0.2, fill: true },
];

// Slow at first, then it takes off.
const curve = (t) => t ** 3.2;
const line = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${i * 7.5} ${(74 - curve(i / 40) * 64).toFixed(1)}`).join('');

const rising = [
  { left: '12%', delay: 0, size: 18 },
  { left: '30%', delay: 1.4, size: 14, d: repost },
  { left: '52%', delay: 0.7, size: 22 },
  { left: '70%', delay: 2.1, size: 16 },
  { left: '88%', delay: 1.1, size: 20 },
];

export default function ViralPost() {
  const ref = useRef(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setT(1);
      return undefined;
    }
    let timer;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        const start = performance.now();
        timer = setInterval(() => {
          setT(Math.min(1, ((performance.now() - start) % (CLIMB + REST)) / CLIMB));
        }, 50);
      },
      { threshold: 0.35 }
    );
    watcher.observe(ref.current);
    return () => {
      clearInterval(timer);
      watcher.disconnect();
    };
  }, []);

  const grown = curve(t);
  const viral = t > 0.62;

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-x-0 top-[4.75rem] mx-auto w-[86%] max-w-[23rem]">
      {/* likes and reposts float up once it takes off */}
      {rising.map((r) => (
        <svg
          key={r.left}
          viewBox="0 0 24 24"
          width={r.size}
          height={r.size}
          fill={r.d ? 'none' : 'currentColor'}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`viral-rise absolute -top-1 text-redBright transition-opacity duration-500 ${t > 0.4 ? '' : 'invisible'}`}
          style={{ left: r.left, animationDelay: `${r.delay}s` }}
        >
          <path d={r.d || heart} />
        </svg>
      ))}

      <div
        className={`relative overflow-hidden rounded-2xl border bg-black/65 text-paper backdrop-blur-md transition-[border-color,box-shadow] duration-700 ${
          viral ? 'border-redBright/60 shadow-[0_0_50px_rgba(255,65,65,.35)]' : 'border-paper/20'
        }`}
      >
        <div className="flex items-center gap-3 px-4 pt-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-redBright to-wine">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="h-5 w-5">
              <path d="M12 3c3 2.500 4 6 4 9v4H8v-4c0-3 1-6.500 4-9ZM8 12l-3 4v2l3-1M16 12l3 4v2l-3-1M12 18.500V21" />
            </svg>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[15px] font-semibold">Your Startup</span>
            <span className="block text-[13px] text-paper/60">@yourstartup</span>
          </span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="ml-auto h-5 w-5 self-start">
            <path d="M17.700 3h3.100l-6.800 7.800L22 21h-6.300l-4.900-6.400L5.200 21H2.100l7.300-8.300L1.700 3h6.400l4.400 5.900L17.700 3Zm-1.100 16.200h1.700L7.200 4.700H5.300l11.300 14.500Z" />
          </svg>
        </div>
        <p className="px-4 pt-3 text-[15px] leading-snug">Today, we launch.</p>

        <div className="mx-4 mt-3 rounded-xl border border-paper/10 bg-black/40 px-3 pt-3">
          <div className="flex items-end justify-between">
            <span>
              <span className="block text-xs text-paper/60">Views</span>
              <span className="block text-2xl font-semibold leading-tight tabular-nums tracking-tight">{short(120 + grown * (totals.views - 120))}</span>
            </span>
            <span
              className={`mb-1 rounded-full bg-redBright px-2.5 py-1 text-xs font-semibold text-black transition duration-500 ${
                viral ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
            >
              Going viral
            </span>
          </div>
          <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="mt-1 block h-16 w-full overflow-visible">
            <defs>
              <linearGradient id="viral-fill" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#FF4141" stopOpacity=".5" />
                <stop offset="1" stopColor="#FF4141" stopOpacity="0" />
              </linearGradient>
              <clipPath id="viral-clip">
                <rect x="0" y="-10" width={t * 300} height="95" />
              </clipPath>
            </defs>
            <g clipPath="url(#viral-clip)">
              <path d={`${line}V80H0Z`} fill="url(#viral-fill)" />
              <path d={line} fill="none" stroke="#FF4141" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
        </div>

        <div className="flex justify-between px-5 py-3.5 text-[13px] tabular-nums">
          {actions.map((a) => {
            const on = a.on && t > a.on;
            return (
              <span key={a.key} className={`flex w-16 items-center gap-1.5 transition-colors duration-300 ${on ? 'text-redBright' : 'text-paper/65'}`}>
                <svg
                  viewBox="0 0 24 24"
                  fill={on && a.fill ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-[18px] w-[18px] ${on ? 'viral-pop' : ''}`}
                >
                  <path d={a.d} />
                </svg>
                {short(2 + grown * totals[a.key])}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
