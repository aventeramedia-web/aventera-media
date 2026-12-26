// Drawings for the cyborg screen, one per step, on a 160 x 110 grid.
// The corners (step buttons) and the bottom middle (sound bars) stay clear.

const RED = '#FF4141';
const PAPER = '#FBFAF7';

const draw = (delay = 0) => ({ pathLength: 1, className: 'scene-draw', style: { animationDelay: `${delay}s` } });
const pop = (delay = 0) => ({ className: 'scene-pop', style: { animationDelay: `${delay}s` } });

function Defs() {
  return (
    <defs>
      <radialGradient id="cs-glow" cx=".5" cy=".42" r=".6">
        <stop stopColor="#7A0A0A" />
        <stop offset=".55" stopColor="#2A0404" />
        <stop offset="1" stopColor="#080202" />
      </radialGradient>
      <linearGradient id="cs-metal" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#E9E4DF" />
        <stop offset=".35" stopColor="#8E8683" />
        <stop offset=".7" stopColor="#2E2624" />
        <stop offset="1" stopColor="#5A1010" />
      </linearGradient>
      <linearGradient id="cs-dark" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#4A4240" />
        <stop offset=".5" stopColor="#1B1514" />
        <stop offset="1" stopColor="#4A0808" />
      </linearGradient>
      <linearGradient id="cs-panel" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#2A1312" />
        <stop offset="1" stopColor="#120707" />
      </linearGradient>
      <linearGradient id="cs-flame" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#FFF1E8" />
        <stop offset=".35" stopColor={RED} />
        <stop offset="1" stopColor={RED} stopOpacity="0" />
      </linearGradient>
      <radialGradient id="cs-eye">
        <stop stopColor="#FFF1E8" />
        <stop offset=".35" stopColor={RED} />
        <stop offset="1" stopColor={RED} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

// Glow, and a grid floor running to the horizon.
function Backdrop() {
  return (
    <g>
      <rect width="160" height="110" fill="url(#cs-glow)" />
      <g stroke={RED} strokeWidth=".3" opacity=".35">
        {[-140, -90, -50, -20, 0, 20, 50, 90, 140].map((x) => (
          <path key={x} d={`M${80 + x * 0.35} 78L${80 + x * 1.3} 110`} />
        ))}
        {[78, 81, 86, 93, 102].map((y) => (
          <path key={y} d={`M0 ${y}H160`} />
        ))}
      </g>
    </g>
  );
}

function Android({ x, y, scale = 1, headphones, talking = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-42 58C-40 41-22 38-10 34H10C22 38 40 41 42 58Z" fill="url(#cs-dark)" stroke={PAPER} strokeOpacity=".25" strokeWidth=".4" />
      <path d="M-24 40-14 58M24 40 14 58M-8 36 0 46 8 36" fill="none" stroke={RED} strokeWidth=".6" opacity=".8" />
      <circle cx="0" cy="50" r="3" fill="url(#cs-eye)" className="scene-pulse" />
      <path d="M-9 16H9V37H-9Z" fill="#171110" />
      <path d="M-6 18V36M-2 20V37M2 20V37M6 18V36" stroke={PAPER} strokeOpacity=".35" strokeWidth="1" />
      <path d="M0-31C15-31 22-22 22-8 22 4 19 12 13 20L7 26H-7L-13 20C-19 12-22 4-22-8-22-22-15-31 0-31Z" fill="url(#cs-metal)" />
      <path d="M0-31V-14M-21 2-11 8-8 25M21 2 11 8 8 25M-14-25-9-14M-1.500 0-3 8H3L1.500 0" fill="none" stroke="#0B0505" strokeOpacity=".7" strokeWidth=".6" />
      {/* the open side of the head */}
      <path d="M2-29C14-29 20-22 20-13L4-15Z" fill="#170808" />
      <path d="M5-26V-18H10V-24M13-23V-17M16-19V-15" fill="none" stroke={RED} strokeWidth=".7" className="scene-pulse" />
      <path d="M-18-8C-18-12-12-13.500 0-13.500S18-12 18-8C18-2 13 1 8 1 4 1 3-2 0-2S-4 1-8 1C-13 1-18-2-18-8Z" fill="#090404" stroke={PAPER} strokeOpacity=".3" strokeWidth=".4" />
      {[-9, 9].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="-6.500" rx="7" ry="5" fill="url(#cs-eye)" className="scene-pulse" />
          <circle cx={cx} cy="-6.500" r="1.900" fill="#FFF1E8" />
        </g>
      ))}
      <rect x="-8" y="11" width="16" height="7" rx="2" fill="#090404" />
      {[-6, -4, -2, 0, 2, 4, 6].map((bx, i) => (
        <rect
          key={bx}
          x={bx - 0.5}
          y={12.2}
          width="1"
          height="4.600"
          rx=".5"
          fill={RED}
          className={talking ? 'scene-bar' : ''}
          style={{ animationDelay: `${-i * 0.23}s` }}
        />
      ))}
      {headphones ? (
        <g>
          <path d="M-25-6C-27-43 27-43 25-6" fill="none" stroke="#1C1514" strokeWidth="4" />
          <path d="M-25-8C-27-41 27-41 25-8" fill="none" stroke={PAPER} strokeOpacity=".4" strokeWidth=".5" />
          {[-30, 21].map((hx) => (
            <g key={hx}>
              <rect x={hx} y="-14" width="9" height="20" rx="4" fill="url(#cs-dark)" stroke={PAPER} strokeOpacity=".3" strokeWidth=".4" />
              <path d={`M${hx + 4.5}-9V1`} stroke={RED} strokeWidth="1" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ) : (
        [-25, 21].map((hx) => <rect key={hx} x={hx} y="-11" width="4" height="12" rx="1.500" fill="#2A2220" stroke={RED} strokeWidth=".4" />)
      )}
    </g>
  );
}

function Rocket({ x, y, scale = 1, wire, still }) {
  const paint = wire ? { fill: 'none', stroke: PAPER, strokeWidth: 0.7 } : { fill: 'url(#cs-metal)', stroke: PAPER, strokeOpacity: 0.4, strokeWidth: 0.4 };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {!wire && <path d="M-4.500 14H4.500L0 32Z" fill="url(#cs-flame)" className={still ? undefined : 'scene-flame'} />}
      <path d="M-7 3-13 12V17L-7 13ZM7 3 13 12V17L7 13Z" fill={wire ? 'none' : '#7A1212'} stroke={wire ? PAPER : RED} strokeWidth={wire ? 0.7 : 0.4} />
      <path d="M0-22C6-16 7.500-8 7.500 0V14H-7.500V0C-7.500-8-6-16 0-22Z" {...paint} />
      <circle cx="0" cy="-5" r="3" fill={wire ? 'none' : '#120707'} stroke={RED} strokeWidth=".9" />
      <path d="M-7.500 6H7.500" stroke={RED} strokeWidth=".7" />
    </g>
  );
}

const Panel = ({ x, y, w, h, r = 2, stroke = PAPER, opacity = 0.3 }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#cs-panel)" stroke={stroke} strokeOpacity={opacity} strokeWidth=".5" />
);

const wave = (n, seed) => Array.from({ length: n }, (_, i) => 1.5 + Math.abs(Math.sin(i * 0.9 + seed) * Math.cos(i * 0.37 + seed)) * 7);

/* Podcasting */

function Record() {
  return (
    <>
      {[34, 44, 54].map((r, i) => (
        <circle key={r} cx="80" cy="45" r={r} fill="none" stroke={RED} strokeWidth=".4" className="scene-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
      <Android x={80} y={49} headphones />
      <g transform="translate(110 74) rotate(-32)">
        <path d="M0 8V34" stroke="#2A2220" strokeWidth="3" />
        <rect x="-7" y="-14" width="14" height="24" rx="7" fill="url(#cs-metal)" stroke={PAPER} strokeOpacity=".5" strokeWidth=".4" />
        <path d="M-7-8H7M-7-4H7M-7 0H7M-3.500-13V3M0-14V3M3.500-13V3" stroke="#0B0505" strokeWidth=".6" opacity=".7" />
        <path d="M-7 3.500H7" stroke={RED} strokeWidth="1.400" />
      </g>
    </>
  );
}

function Timeline() {
  const tracks = [
    { y: 34, seed: 1, clips: [[28, 46], [76, 30], [108, 24]] },
    { y: 50, seed: 4, clips: [[36, 24], [62, 50], [114, 18]] },
    { y: 66, seed: 7, clips: [[28, 70], [100, 32]] },
  ];
  return (
    <>
      <Panel x={24} y={30} w={112} h={52} r={3} />
      {tracks.map((t, ti) =>
        t.clips.map(([x, w], ci) => (
          <g key={`${t.y}-${x}`} {...pop(0.1 + (ti * 2 + ci) * 0.09)}>
            <rect x={x} y={t.y} width={w} height="12" rx="1.500" fill={ti === 1 ? '#7A1212' : '#3A1C1A'} stroke={RED} strokeOpacity=".7" strokeWidth=".4" />
            {wave(Math.floor((w - 3) / 1.6), t.seed + ci).map((h, i) => (
              <rect key={i} x={x + 2 + i * 1.6} y={t.y + 6 - h / 2} width=".8" height={h} rx=".4" fill={ti === 1 ? PAPER : RED} opacity=".85" />
            ))}
          </g>
        ))
      )}
      <g className="scene-playhead">
        <path d="M28 28V82" stroke={PAPER} strokeWidth=".8" />
        <path d="M25.500 25H30.500V28L28 30.500 25.500 28Z" fill={PAPER} />
      </g>
    </>
  );
}

function Clips() {
  const phones = [
    { x: 30, from: '35px', scale: 0.4 },
    { x: 65, from: '0px', scale: 0.4 },
    { x: 100, from: '-35px', scale: 0.4 },
  ];
  return (
    <>
      {phones.map((p, i) => (
        <g key={p.x} className="scene-slide" style={{ '--from': p.from }}>
          <Panel x={p.x} y={24} w={30} h={56} r={4} stroke={i === 1 ? RED : PAPER} opacity={i === 1 ? 1 : 0.45} />
          <svg x={p.x + 2} y="26" width="26" height="52" viewBox="0 0 26 52">
            <rect width="26" height="52" rx="2.500" fill={i === 1 ? '#5A0D0D' : '#2A0E0D'} />
            <Android x={[9, 13, 18][i]} y={24} scale={[0.4, 0.46, 0.4][i]} headphones />
          </svg>
          <rect x={p.x + 5} y="65" width="20" height="3.500" rx="1" fill={PAPER} />
          <rect x={p.x + 8} y="70.500" width="14" height="3" rx="1" fill={RED} {...pop(1.6 + i * 0.15)} />
        </g>
      ))}
      {/* the laser cuts */}
      {[62.5, 97.5].map((x, i) => (
        <path key={x} d={`M${x} 16V88`} stroke={RED} strokeWidth="1" {...draw(0.2 + i * 0.3)} />
      ))}
    </>
  );
}

function Schedule() {
  const planned = [1, 3, 5, 8, 9, 11, 14, 16, 17, 19];
  return (
    <>
      <Panel x={38} y={20} w={84} h={62} r={3} />
      <rect x="38" y="20" width="84" height="9" rx="3" fill="#7A1212" />
      {[50, 80, 110].map((x) => (
        <path key={x} d={`M${x} 17V23`} stroke={PAPER} strokeWidth="1.600" strokeLinecap="round" />
      ))}
      {Array.from({ length: 20 }, (_, i) => {
        const x = 42 + (i % 5) * 15.4;
        const y = 33 + Math.floor(i / 5) * 12;
        const at = planned.indexOf(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width="13.500" height="10" rx="1.500" fill="#1B0D0C" stroke={PAPER} strokeOpacity=".2" strokeWidth=".4" />
            {at >= 0 && (
              <g {...pop(0.4 + at * 0.28)}>
                <rect x={x} y={y} width="13.500" height="10" rx="1.500" fill={RED} />
                <path d={`M${x + 5.2} ${y + 2.5}V${y + 7.5}L${x + 9.4} ${y + 5}Z`} fill={PAPER} />
              </g>
            )}
          </g>
        );
      })}
      <path d="M42 78 58 66 73 69 90 50 104 47 120 26" fill="none" stroke={PAPER} strokeWidth="1.400" strokeLinejoin="round" pathLength="1" className="scene-draw" style={{ animationDelay: '.5s', animationDuration: '2.800s' }} />
      <circle cx="120" cy="26" r="2.400" fill={PAPER} {...pop(3.2)} />
    </>
  );
}

/* Launch videos */

function Talk() {
  return (
    <>
      <Android x={54} y={58} scale={0.86} />
      <g {...pop(0.3)}>
        <path d="M86 30H126A4 4 0 0 1 130 34V48A4 4 0 0 1 126 52H94L85 58 87 50A4 4 0 0 1 84 47V34A4 4 0 0 1 86 30Z" fill={RED} />
        {wave(17, 2).map((h, i) => (
          <rect key={i} x={90 + i * 2.1} y={41 - h} width="1.100" height={h * 2} rx=".5" fill={PAPER} className="scene-bar" style={{ animationDelay: `${-i * 0.17}s` }} />
        ))}
      </g>
      <g {...pop(1)}>
        <Panel x={92} y={58} w={40} h={22} r={4} stroke={RED} opacity={0.9} />
        <path d="M112 62.500c3 2 4 5 4 7.500v3h-8v-3c0-2.500 1-5.500 4-7.500ZM108 69l-2.500 3.500v1.500l2.500-1M116 69l2.500 3.500v1.500l-2.500-1M112 74.500V77" fill="none" stroke={PAPER} strokeWidth=".9" strokeLinejoin="round" />
        <path d="M97 65h5M97 69h4M97 73h5M122 65h5M123 69h4M122 73h5" stroke={PAPER} strokeOpacity=".5" strokeWidth="1" strokeLinecap="round" />
      </g>
    </>
  );
}

function Storyboard() {
  const cells = [0, 1, 2, 3, 4, 5].map((i) => [32 + (i % 3) * 33, 20 + Math.floor(i / 3) * 33]);
  const sketches = [
    'M5 17 12 8 17 13 21 10 26 17ZM22 5.500a1.500 1.500 0 1 0 .1 0',
    'M15.500 4a4 4 0 1 0 .1 0M7 19c1-6 4-7 8.500-7s7.500 1 8.500 7Z',
    'M5 4H26V16H5ZM5 7.500H26M8 11h7M8 13.500h5M19 10h4v4h-4Z',
    'M15.500 2c2.500 2 3 5 3 7.500V14h-6V9.500c0-2.500.500-5.500 3-7.500ZM12.500 9l-3 4v2l3-1M18.500 9l3 4v2l-3-1M15.500 15.500V19',
    'M4 17C10 17 14 14 17 10s5-6 9-6M20 4h6v6',
    'M4 4H27V18H4ZM13 7.500V14.500L19 11Z',
  ];
  return cells.map(([x, y], i) => (
    <g key={x + y * 200}>
      <g {...pop(i * 0.12)}>
        <Panel x={x} y={y} w={31} h={31} r={2} stroke={i === 3 ? RED : PAPER} opacity={i === 3 ? 1 : 0.4} />
      </g>
      <g transform={`translate(${x} ${y + 1.500})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={sketches[i]} stroke={i === 3 ? RED : PAPER} strokeWidth="1" {...draw(0.4 + i * 0.45)} />
        <path d="M4 23.500H27M4 26.500H18" stroke={PAPER} strokeOpacity=".5" strokeWidth=".9" {...draw(0.7 + i * 0.45)} />
      </g>
    </g>
  ));
}

function Motion() {
  return (
    <>
      <path d="M46 78C62 78 60 20 80 20S98 78 114 78" fill="none" stroke={RED} strokeWidth=".6" strokeDasharray="1.500 1.500" />
      {[[46, 78], [114, 78]].map(([x, y]) => (
        <rect key={x} x={x - 2} y={y - 2} width="4" height="4" fill={RED} transform={`rotate(45 ${x} ${y})`} />
      ))}
      <g className="scene-float">
        {/* the drawn half and the finished half of the same rocket */}
        <svg x="40" y="0" width="40" height="110" viewBox="40 0 40 110">
          <Rocket x={80} y={43} scale={1.35} wire />
          <path d="M60 22H80M60 43H80M60 62H80M70 14V74" stroke={PAPER} strokeOpacity=".3" strokeWidth=".4" strokeDasharray="1 1" />
        </svg>
        <svg x="80" y="0" width="40" height="110" viewBox="80 0 40 110">
          <Rocket x={80} y={43} scale={1.35} />
        </svg>
      </g>
      <path d="M80 8V84" stroke={RED} strokeWidth=".9" className="scene-pulse" />
    </>
  );
}

function Versions() {
  const formats = [
    { x: 27, y: 32, w: 17, h: 30, scale: 0.42 },
    { x: 116, y: 36, w: 23, h: 23, scale: 0.36 },
    { x: 46, y: 73, w: 17, h: 21, scale: 0.32, low: true },
    { x: 95, y: 73, w: 21, h: 21, scale: 0.32, low: true },
  ];
  return (
    <>
      <g fill="none" stroke={RED} strokeWidth=".6">
        <path d="M54 50H44" {...draw(0.3)} />
        <path d="M106 50H116" {...draw(0.3)} />
        <path d="M64 67V73" {...draw(0.3)} />
        <path d="M100 67V73" {...draw(0.3)} />
      </g>
      <Panel x={54} y={33} w={52} h={34} r={2.5} stroke={RED} opacity={1} />
      <Rocket x={80} y={48} scale={0.54} />
      <path d="M58 63H102" stroke={PAPER} strokeOpacity=".3" strokeWidth=".9" strokeLinecap="round" />
      <path d="M58 63H84" stroke={RED} strokeWidth=".9" strokeLinecap="round" {...draw(0.3)} />
      {formats.map((f, i) => (
        <g key={f.x} {...pop(0.7 + i * 0.3)}>
          <Panel x={f.x} y={f.y} w={f.w} h={f.h} r={2} opacity={0.7} />
          <Rocket x={f.x + f.w / 2} y={f.y + f.h / 2 - 2} scale={f.scale} still />
        </g>
      ))}
    </>
  );
}

const scenes = {
  record: Record,
  timeline: Timeline,
  clips: Clips,
  schedule: Schedule,
  talk: Talk,
  storyboard: Storyboard,
  motion: Motion,
  versions: Versions,
};

export default function CyborgScene({ name }) {
  const Scene = scenes[name];
  return (
    <svg viewBox="0 0 160 110" className="absolute inset-0 h-full w-full">
      <Defs />
      <Backdrop />
      <Scene />
    </svg>
  );
}
