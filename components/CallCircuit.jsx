// A faint circuit behind the page. It follows the dashed guide lines down both sides,
// then turns in and plugs into the "Book a call" button at the end.
// It hangs from the call section, so it needs no measuring: the side lines simply
// reach up past the top of the page.

const RED = '#FF4141';
const BUTTON_Y = 80; // the button's centre, in the 230px strip at the bottom of the section

const left = `M0 0V30L50 ${BUTTON_Y}H530`;
const right = `M1200 0V30L1150 ${BUTTON_Y}H670`;
const extra = [
  `M150 ${BUTTON_Y}L182 112H470L486 96H548`,
  `M1050 ${BUTTON_Y}L1018 112H730L714 96H652`,
  `M330 ${BUTTON_Y}L354 56H372M870 ${BUTTON_Y}L846 56H828`,
  `M250 112L270 132H330M950 112L930 132H870`,
  'M600 104V230M588 104V150L560 178V230M612 104V150L640 178V230',
];
const nodes = [[375, 56], [825, 56], [333, 132], [867, 132], [150, 80], [1050, 80]];

function Side({ flip }) {
  const id = flip ? 'circuit-right' : 'circuit-left';
  return (
    <div className={`absolute bottom-[230px] hidden h-[24000px] w-20 -translate-x-1/2 overflow-hidden min-[1240px]:block ${flip ? 'left-[calc(50%+600px)] -scale-x-100' : 'left-[calc(50%-600px)]'}`}>
      <svg width="80" height="100%" className="absolute inset-0 opacity-[.16]">
        <defs>
          <pattern id={id} width="80" height="900" patternUnits="userSpaceOnUse">
            <g fill="none" stroke={RED}>
              <path d="M40 0V900M40 110L56 126V230L40 246M40 420L22 438V520M40 640H58M40 700L26 714V760L40 774" />
              <circle cx="22" cy="523" r="3" />
              <circle cx="61" cy="640" r="3" />
            </g>
            <circle cx="40" cy="110" r="2" fill={RED} />
            <circle cx="40" cy="420" r="2" fill={RED} />
          </pattern>
        </defs>
        <rect width="80" height="100%" fill={`url(#${id})`} />
      </svg>
      <div className="circuit-fall absolute inset-x-0 -top-[1200px] bottom-0" />
    </div>
  );
}

export default function CallCircuit() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Side />
      <Side flip />

      {/* the cyborg, just visible behind the words */}
      <svg viewBox="-46 -34 92 74" fill="none" stroke={RED} strokeWidth=".35" className="absolute bottom-[140px] left-1/2 h-[300px] -translate-x-1/2 opacity-[.12] md:bottom-[172px]">
        <path d="M0-31C15-31 22-22 22-8 22 4 19 12 13 20L7 26H-7L-13 20C-19 12-22 4-22-8-22-22-15-31 0-31Z" />
        <path d="M0-31V-14M-21 2-11 8-8 25M21 2 11 8 8 25M-14-25-9-14M-1.5 0-3 8H3L1.5 0M5-26V-18H10V-24M13-23V-17M-8 11H8V18H-8Z" />
        <path d="M-18-8C-18-12-12-13.500 0-13.500S18-12 18-8C18-2 13 1 8 1 4 1 3-2 0-2S-4 1-8 1C-13 1-18-2-18-8ZM-25-11H-22V1H-25ZM25-11H22V1H25Z" />
        <path d="M-6 26V40M-2 26V40M2 26V40M6 26V40M-9 24V40M9 24V40" />
        <g fill={RED} stroke="none" className="scene-pulse">
          <circle cx="-9" cy="-6.500" r="2.200" />
          <circle cx="9" cy="-6.500" r="2.200" />
        </g>
      </svg>

      {/* the lines into the button */}
      <div className="absolute inset-x-0 -bottom-8 h-[230px] overflow-hidden md:bottom-0">
        <svg viewBox="0 0 1200 230" fill="none" stroke={RED} className="absolute left-1/2 top-0 h-[230px] w-[1200px] max-w-none -translate-x-1/2">
          <g opacity=".16">
            {[left, right, ...extra].map((d) => (
              <path key={d} d={d} />
            ))}
            {nodes.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#000" />
            ))}
          </g>
          {[left, right].map((d) => (
            <path key={d} d={d} pathLength="1" className="circuit-pulse" />
          ))}
        </svg>
      </div>
    </div>
  );
}
