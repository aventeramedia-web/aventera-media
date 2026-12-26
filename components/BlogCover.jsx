// Line drawings for blog covers, in the brand colours. An article picks one
// with "cover" in its details; without a match it gets the frames drawing.
const paper = '#FBFAF7';
const red = '#FF4141';
const dim = { stroke: paper, strokeOpacity: 0.35, strokeWidth: 3, fill: 'none' };
const lit = { stroke: red, strokeWidth: 4, fill: 'none' };

const covers = {
  bars: (
    <>
      {[90, 150, 220, 310].map((h, i) => (
        <rect key={h} x={230 + i * 100} y={375 - h} width="66" height={h} rx="8" {...(i === 2 ? lit : dim)} />
      ))}
      <path d="M200 375h440" {...dim} />
    </>
  ),
  timeline: (
    <>
      <rect x="180" y="190" width="440" height="80" rx="12" {...dim} />
      <rect x="180" y="190" width="190" height="80" rx="12" {...lit} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${180 + i * 40} 300v${i % 3 ? 12 : 26}`} {...dim} />
      ))}
      <path d="M370 150v190" {...lit} />
      <circle cx="370" cy="145" r="9" fill={red} />
    </>
  ),
  script: (
    <>
      <rect x="270" y="75" width="260" height="300" rx="14" {...dim} />
      {[125, 160, 230, 265, 300].map((y, i) => (
        <path key={y} d={`M305 ${y}h${[190, 130, 190, 160, 100][i]}`} {...dim} />
      ))}
      <path d="M305 195h190" {...lit} strokeWidth="10" strokeLinecap="round" />
    </>
  ),
  checklist: [115, 195, 275].map((y, i) => (
    <g key={y}>
      <rect x="230" y={y} width="50" height="50" rx="10" {...(i < 2 ? lit : dim)} />
      {i < 2 && <path d={`m242 ${y + 26} 10 11 18-22`} {...lit} strokeLinecap="round" strokeLinejoin="round" />}
      <path d={`M310 ${y + 25}h${[250, 190, 220][i]}`} {...dim} />
    </g>
  )),
  hub: (
    <>
      {[[210, 120], [590, 120], [170, 235], [630, 235], [250, 350], [550, 350]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path d={`M400 225 ${x} ${y}`} {...dim} />
          <circle cx={x} cy={y} r="24" {...dim} fill="#1a0808" />
        </g>
      ))}
      <circle cx="400" cy="225" r="58" {...lit} fill="#1a0808" />
      <path d="M385 200v50l40-25-40-25Z" fill={red} />
    </>
  ),
  frames: (
    <>
      <rect x="170" y="140" width="190" height="130" rx="12" {...dim} />
      <rect x="440" y="140" width="190" height="130" rx="12" {...dim} />
      <rect x="290" y="105" width="220" height="200" rx="14" {...lit} fill="#1a0808" />
      <path d="M380 170v70l55-35-55-35Z" fill={red} />
    </>
  ),
  rocket: (
    <>
      <path d="M400 80c45 40 60 90 60 150v50H340v-50c0-60 15-110 60-150Z" {...lit} strokeLinejoin="round" />
      <circle cx="400" cy="185" r="22" {...lit} />
      <path d="M340 225l-42 50v40l42-25M460 225l42 50v40l-42-25" {...dim} strokeLinejoin="round" />
      <path d="M375 305v45M400 305v70M425 305v45" {...dim} strokeLinecap="round" />
    </>
  ),
  formats: [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 195 + (i % 3) * 145;
    const y = 95 + Math.floor(i / 3) * 140;
    return (
      <g key={i}>
        <rect x={x} y={y} width="120" height="115" rx="12" {...(i === 4 ? lit : dim)} />
        {i === 0 && <path d={`M${x + 25} ${y + 57}h70`} {...dim} />}
        {i === 1 && <circle cx={x + 60} cy={y + 57} r="24" {...dim} />}
        {i === 2 && <path d={`m${x + 30} ${y + 80} 30-46 30 46Z`} {...dim} />}
        {i === 3 && <rect x={x + 42} y={y + 24} width="36" height="66" rx="6" {...dim} />}
        {i === 4 && <path d={`M${x + 46} ${y + 34}v46l36-23-36-23Z`} fill={red} />}
        {i === 5 && <path d={`M${x + 25} ${y + 42}h70M${x + 25} ${y + 72}h45`} {...dim} />}
      </g>
    );
  }),
  same: Array.from({ length: 15 }, (_, i) => {
    const x = 230 + (i % 5) * 85;
    const y = 125 + Math.floor(i / 5) * 100;
    return i === 8 ? (
      <circle key={i} cx={x} cy={y} r="32" {...lit} />
    ) : (
      <rect key={i} x={x - 28} y={y - 28} width="56" height="56" rx="8" {...dim} />
    );
  }),
  mixer: [0, 1, 2, 3, 4].map((i) => {
    const x = 240 + i * 80;
    const y = [270, 180, 230, 140, 250][i];
    return (
      <g key={i}>
        <path d={`M${x} 95v260`} {...dim} strokeLinecap="round" />
        <rect x={x - 24} y={y} width="48" height="30" rx="8" {...(i === 3 ? lit : dim)} fill="#1a0808" />
      </g>
    );
  }),
  path: (
    <>
      <path d="M150 325c90 0 90-90 180-90s90-70 170-70 80-50 150-50" {...dim} />
      {[[150, 325], [330, 235], [500, 165]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="15" {...dim} fill="#1a0808" />
      ))}
      <circle cx="650" cy="115" r="24" {...lit} fill="#1a0808" />
      <path d="M643 103v24l18-12-18-12Z" fill={red} />
    </>
  ),
  phone: (
    <>
      <rect x="225" y="120" width="110" height="210" rx="18" {...dim} />
      <rect x="465" y="120" width="110" height="210" rx="18" {...dim} />
      <rect x="330" y="75" width="140" height="300" rx="22" {...lit} fill="#1a0808" />
      <path d="M383 185v64l48-32-48-32Z" fill={red} />
      <path d="M355 320h90M355 342h55" {...dim} strokeLinecap="round" />
    </>
  ),
  webinar: (
    <>
      <rect x="250" y="75" width="300" height="180" rx="14" {...lit} />
      <circle cx="400" cy="145" r="24" {...lit} />
      <path d="M352 235c0-32 20-48 48-48s48 16 48 48" {...lit} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${215 + i * 80} 375c0-30 12-44 25-44s25 14 25 44`} {...dim} strokeLinecap="round" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={240 + i * 80} cy="307" r="15" {...dim} />
      ))}
    </>
  ),
  calendar: (
    <>
      <rect x="260" y="95" width="280" height="270" rx="16" {...dim} />
      <path d="M260 155h280M325 75v40M475 75v40" {...dim} strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={285 + (i % 4) * 62}
          y={180 + Math.floor(i / 4) * 58}
          width="42"
          height="38"
          rx="7"
          {...(i === 6 ? { ...lit, fill: red } : dim)}
        />
      ))}
    </>
  ),
  signal: (
    <>
      {[70, 120, 170].map((r) => (
        <path key={r} d={`M${400 - r * 0.8} ${225 - r * 0.6}a${r} ${r} 0 0 0 0 ${r * 1.2}M${400 + r * 0.8} ${225 - r * 0.6}a${r} ${r} 0 0 1 0 ${r * 1.2}`} {...dim} strokeLinecap="round" />
      ))}
      <circle cx="400" cy="225" r="34" {...lit} />
      <path d="M392 210v30l23-15-23-15Z" fill={red} />
    </>
  ),
  split: (
    <>
      <rect x="170" y="145" width="200" height="160" rx="14" {...lit} />
      <path d="M250 195v60l48-30-48-30Z" fill={red} />
      <path d="M385 225h55" {...dim} />
      {[0, 1, 2].map((c) =>
        [105, 235].map((y) => <rect key={`${c}${y}`} x={455 + c * 68} y={y} width="54" height="110" rx="9" {...dim} />),
      )}
    </>
  ),
  tiers: [
    [270, 330, 260],
    [300, 265, 200],
    [330, 200, 140],
  ]
    .map(([x, y, w], i) => <rect key={y} x={x} y={y} width={w} height="50" rx="25" {...(i === 1 ? lit : dim)} />)
    .concat(<circle key="top" cx="400" cy="140" r="30" {...dim} />),
  mic: (
    <>
      <rect x="350" y="80" width="100" height="170" rx="50" {...lit} />
      <path d="M310 200c0 60 40 95 90 95s90-35 90-95M400 295v65M345 360h110" {...dim} strokeLinecap="round" />
      <path d="M375 130h50M375 160h50" {...lit} strokeLinecap="round" />
    </>
  ),
  wave: Array.from({ length: 29 }, (_, i) => {
    const h = 26 + Math.round(Math.abs(Math.sin(i * 0.9) * 90 + Math.cos(i * 0.37) * 60));
    const on = (i > 5 && i < 11) || (i > 17 && i < 23);
    return <path key={i} d={`M${176 + i * 16} ${225 - h}v${h * 2}`} {...(on ? lit : dim)} strokeWidth="6" strokeLinecap="round" />;
  }),
  guests: (
    <>
      <circle cx="270" cy="235" r="38" {...dim} />
      <path d="M200 365c0-50 30-75 70-75s70 25 70 75" {...dim} strokeLinecap="round" />
      <circle cx="530" cy="235" r="38" {...lit} />
      <path d="M460 365c0-50 30-75 70-75s70 25 70 75" {...lit} strokeLinecap="round" />
      <path d="M300 90h110a14 14 0 0 1 14 14v42a14 14 0 0 1-14 14h-80l-24 22v-22h-6a14 14 0 0 1-14-14v-42a14 14 0 0 1 14-14Z" {...dim} />
      <path d="M312 115h86M312 137h54" {...dim} strokeLinecap="round" />
    </>
  ),
  thumbs: ['A', 'B', 'C'].map((l, i) => (
    <g key={l}>
      <rect x={135 + i * 185} y="150" width="160" height="96" rx="10" {...(i === 1 ? lit : dim)} />
      <circle cx={260 + i * 185} cy="190" r="16" {...(i === 1 ? lit : dim)} />
      <path d={`M${152 + i * 185} 205h55M${152 + i * 185} 224h80`} {...(i === 1 ? lit : dim)} />
      <text x={215 + i * 185} y="300" textAnchor="middle" fill={i === 1 ? red : paper} fillOpacity={i === 1 ? 1 : 0.5} fontSize="28">
        {l}
      </text>
    </g>
  )),
};

// The cover's frame when it sits at the top of a page.
export const coverFrame = 'aspect-[16/9] max-w-[1100px]';

export default function BlogCover({ name, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-paper/10 bg-[radial-gradient(circle_at_50%_120%,#8f0808,#3a0404_45%,#120c0c_80%)] ${className}`}
    >
      <svg
        viewBox="0 0 800 450"
        aria-hidden="true"
        className="h-full w-full font-heading transition-transform duration-500 group-hover:scale-105"
      >
        {covers[name] || covers.frames}
      </svg>
    </div>
  );
}
