'use client';

import { useRef } from 'react';
import CyborgScene from './CyborgScene';

// Corner spots for the step buttons, and where each one's line starts (in % of the screen).
const corners = [
  { className: 'left-[4%] top-[6%]', from: [18, 13] },
  { className: 'right-[4%] top-[6%]', from: [82, 13] },
  { className: 'left-[4%] bottom-[7%]', from: [18, 86] },
  { className: 'right-[4%] bottom-[7%]', from: [82, 86] },
];

// A line from a step button to the edge of the target, drawn on a 160 x 110 grid.
function linkPath([x, y], [tx, ty], box) {
  const side = x < 50 ? 1 : -1;
  let turn = x + side * 7;
  if (box) turn = side > 0 ? Math.max(turn, tx - box[0] / 2 + 3) : Math.min(turn, tx + box[0] / 2 - 3);
  const end = box
    ? [turn, ty + (y < 50 ? -box[1] / 2 : box[1] / 2)]
    : [tx - side * 11, ty + (y < 50 ? -6 : 14)];
  return [[x, y], [turn, y], end].map(([a, b], i) => `${i ? 'L' : 'M'}${a * 1.6} ${b * 1.1}`).join('');
}

// A machine-vision style screen: one drawing per step, with a scan, a glitch and a
// target that locks on each time it changes.
export default function CyborgScreen({ frames, icons, active, running, seconds, onPick }) {
  const ref = useRef(null);
  const { scene, target, box } = frames[active];

  // Tilts the screen and moves the crosshair with the mouse, without re-rendering.
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--x', (e.clientX - box.left) / box.width);
    ref.current.style.setProperty('--y', (e.clientY - box.top) / box.height);
  };
  const leave = () => {
    ref.current.style.removeProperty('--x');
    ref.current.style.removeProperty('--y');
  };

  return (
    <div className="mx-auto w-full max-w-[27rem] [perspective:1200px] lg:mr-0">
      <div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        className="cyborg group relative aspect-[16/11] overflow-hidden rounded-2xl border border-redBright/30 bg-black"
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div key={scene} className="cyborg-zoom absolute inset-0">
            <CyborgScene name={scene} />
          </div>

          {/* everything keyed on the step plays again each time the drawing changes */}
          <div key={`glitch-${active}`}>
            {['a', 'b'].map((g) => (
              <div key={g} className={`cyborg-glitch cyborg-glitch-${g} absolute inset-0 bg-[#ff2a2a]`}>
                <div className="absolute inset-0 mix-blend-multiply contrast-125 grayscale">
                  <CyborgScene name={scene} />
                </div>
              </div>
            ))}
            <div className="cyborg-scan absolute inset-x-0 h-[35%]" />
          </div>

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,.75))]" />
          <div className="cyborg-lines absolute inset-0" />

          <svg viewBox="0 0 160 110" className="absolute inset-0 h-full w-full">
            {corners.slice(0, frames.length).map(({ from }, i) => (
              <path
                key={from.join()}
                d={linkPath(from, target, box)}
                pathLength="1"
                fill="none"
                stroke="#FF4141"
                strokeWidth="0.4"
                className={i === active ? 'cyborg-link' : 'opacity-0'}
              />
            ))}
          </svg>

          {/* the target: a frame around words, or a round one for faces and objects */}
          <div
            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-700 ${box ? '' : 'aspect-square w-[36%]'}`}
            style={{ left: `${target[0]}%`, top: `${target[1]}%`, ...(box && { width: `${box[0]}%`, height: `${box[1]}%` }) }}
          >
            {box ? (
              <div key={active} className="cyborg-lock relative h-full w-full">
                {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'left-0 bottom-0 border-l-2 border-b-2', 'right-0 bottom-0 border-r-2 border-b-2'].map((c) => (
                  <span key={c} className={`absolute h-5 w-5 border-redBright ${c}`} />
                ))}
              </div>
            ) : (
            <svg key={active} viewBox="0 0 200 200" fill="none" stroke="#FF4141" className="cyborg-lock h-full w-full overflow-visible">
              <path d="M40 62V40h22M138 40h22v22M160 138v22h-22M62 160H40v-22" strokeWidth="3" />
              <circle cx="100" cy="100" r="94" strokeWidth="1" strokeOpacity=".5" strokeDasharray="2 7" className="cyborg-spin" />
              <circle cx="100" cy="100" r="86" strokeWidth="4" strokeOpacity=".85" strokeDasharray="70 200 30 240" className="cyborg-spin-back" />
              <path d="M100 0v12M100 188v12M0 100h12M188 100h12" strokeWidth="2" />
            </svg>
            )}
          </div>

          {/* follows the mouse */}
          <div className="cyborg-cross-x absolute inset-y-0 w-px bg-redBright/50 opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="cyborg-cross-y absolute inset-x-0 h-px bg-redBright/50 opacity-0 transition-opacity group-hover:opacity-100" />

          <div className="absolute bottom-[8%] left-1/2 flex h-[9%] -translate-x-1/2 items-center gap-px md:gap-[2px]">
            {Array.from({ length: 21 }, (_, i) => (
              <span
                key={i}
                className="cyborg-bar h-full w-px md:w-[1.5px] rounded-full bg-redBright"
                style={{ animationDelay: `${-((i * 7) % 11) * 0.13}s` }}
              />
            ))}
          </div>
        </div>

        {icons.map((d, i) => (
          <button
            key={corners[i].className}
            type="button"
            onClick={() => onPick(i)}
            aria-label={`Show step ${i + 1}`}
            aria-pressed={i === active}
            className={`absolute flex h-11 w-14 items-center justify-center rounded-lg border backdrop-blur-sm transition duration-500 ${corners[i].className} ${
              i === active
                ? 'border-redBright bg-redBright/25 text-paper shadow-[0_0_30px_rgba(255,59,48,.5)]'
                : 'border-paper/25 bg-black/50 text-paper/60 hover:border-redBright/70 hover:text-paper'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
              <path d={d} />
            </svg>
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="mt-5 flex gap-2">
        {frames.map((f, i) => (
          <div key={f.scene} className="h-0.5 flex-1 overflow-hidden rounded-full bg-paper/15">
            {i <= active && (
              <div
                key={`${i}-${active}`}
                className={`h-full origin-left bg-redBright ${i === active ? 'cyborg-timer' : ''}`}
                style={i === active ? { animationDuration: `${seconds}s`, animationPlayState: running ? 'running' : 'paused' } : undefined}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
