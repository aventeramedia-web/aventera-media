// Illustrations for the scroll steps, drawn in the site's own palette.
const line = { stroke: '#FBFAF7', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const panel = { fill: 'url(#art-panel)', stroke: 'rgba(251,250,247,0.28)', strokeWidth: 1.5 };

const art = {
  // studio microphone
  share: (
    <>
      <rect x="92" y="30" width="56" height="100" rx="28" {...panel} />
      <path d="M100 62h40M100 78h40M100 94h40" {...line} opacity="0.45" />
      <path d="M72 100v6a48 48 0 0 0 96 0v-6M120 154v36M90 190h60" {...line} fill="none" />
      <circle cx="120" cy="46" r="5" fill="#FF4141" />
    </>
  ),
  // edit timeline
  shape: (
    <>
      <rect x="24" y="46" width="192" height="132" rx="16" {...panel} />
      <rect x="42" y="66" width="66" height="22" rx="6" fill="#FF4141" />
      <rect x="114" y="66" width="84" height="22" rx="6" fill="rgba(251,250,247,0.22)" />
      <rect x="42" y="96" width="98" height="22" rx="6" fill="rgba(251,250,247,0.14)" />
      <rect x="146" y="96" width="52" height="22" rx="6" fill="#CC0202" />
      <path d="M44 146v8M54 138v24M64 143v14M74 134v32M84 141v18M94 146v8M104 137v26M114 143v14M134 134v32M144 141v18M154 146v8M164 138v24M174 143v14M184 136v28M194 146v8" {...line} opacity="0.6" />
      <path d="M124 38v148" {...line} />
      <path d="m116 32 8 10 8-10Z" fill="#FBFAF7" />
    </>
  ),
  // one recording fanned into vertical clips
  repurpose: (
    <>
      <rect x="40" y="56" width="74" height="124" rx="14" transform="rotate(-12 77 118)" {...panel} />
      <rect x="126" y="56" width="74" height="124" rx="14" transform="rotate(12 163 118)" {...panel} />
      <rect x="80" y="38" width="80" height="148" rx="16" {...panel} />
      <circle cx="120" cy="102" r="22" fill="#FF4141" />
      <path d="m113 91 18 11-18 11Z" fill="#FBFAF7" />
      <path d="M98 152h44M106 165h28" {...line} opacity="0.6" />
    </>
  ),
  // publishing calendar
  publish: (
    <>
      <rect x="36" y="48" width="168" height="142" rx="18" {...panel} />
      <path d="M36 84h168M78 36v24M162 36v24" {...line} />
      {[0, 1, 2, 3].map((c) =>
        [0, 1, 2].map((r) => (
          <rect
            key={`${c}-${r}`}
            x={56 + c * 34}
            y={98 + r * 29}
            width="24"
            height="20"
            rx="5"
            fill={(c + r * 2) % 3 === 0 ? '#FF4141' : 'rgba(251,250,247,0.14)'}
          />
        ))
      )}
    </>
  ),
  // kickoff conversation
  talk: (
    <>
      <path d="M44 44h104a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H84l-28 24v-24H44a16 16 0 0 1-16-16V60a16 16 0 0 1 16-16Z" {...panel} />
      <path d="M52 70h88M52 92h56" {...line} opacity="0.55" />
      <path d="M116 112h80a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16h-6v22l-26-22h-48a16 16 0 0 1-16-16v-32a16 16 0 0 1 16-16Z" {...panel} />
      <circle cx="134" cy="144" r="6" fill="#FF4141" />
      <circle cx="156" cy="144" r="6" fill="#FF4141" />
      <circle cx="178" cy="144" r="6" fill="#FF4141" />
    </>
  ),
  // script page with storyboard frames
  board: (
    <>
      <rect x="34" y="28" width="112" height="156" rx="14" {...panel} />
      <path d="M54 56h58M54 76h72M54 96h48M54 116h66M54 136h40" {...line} opacity="0.5" />
      <rect x="104" y="72" width="104" height="58" rx="10" {...panel} />
      <path d="m112 122 24-26 18 18 14-12 30 20" {...line} fill="none" />
      <circle cx="184" cy="90" r="8" fill="#FF4141" />
      <rect x="104" y="138" width="104" height="58" rx="10" {...panel} />
      <path d="m146 154 24 13-24 13Z" fill="#FF4141" />
    </>
  ),
  // motion curve with keyframes
  motion: (
    <>
      <rect x="28" y="40" width="184" height="144" rx="18" {...panel} />
      <path d="M50 84h140M50 112h140M50 140h140" {...line} opacity="0.14" />
      <path d="M50 158c60 0 50-92 140-92" stroke="#FF4141" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M50 158h56M134 66h56" {...line} opacity="0.5" />
      <rect x="43" y="151" width="14" height="14" transform="rotate(45 50 158)" fill="#FBFAF7" />
      <rect x="183" y="59" width="14" height="14" transform="rotate(45 190 66)" fill="#FBFAF7" />
      <circle cx="118" cy="112" r="9" fill="#FBFAF7" />
    </>
  ),
  // the same film in three shapes
  formats: (
    <>
      <rect x="26" y="40" width="146" height="84" rx="12" {...panel} />
      <path d="m90 66 28 16-28 16Z" fill="#FF4141" />
      <rect x="148" y="66" width="66" height="118" rx="14" {...panel} />
      <path d="m173 112 20 12-20 12Z" fill="#FF4141" />
      <rect x="62" y="108" width="80" height="80" rx="12" {...panel} />
      <path d="m93 136 22 12-22 12Z" fill="#FF4141" />
    </>
  ),
  // lift-off
  liftoff: (
    <>
      <path d="M120 22c26 22 34 52 34 80v42H86v-42c0-28 8-58 34-80Z" {...panel} />
      <circle cx="120" cy="88" r="14" fill="#FF4141" />
      <path d="M86 108l-26 30v22l26-14M154 108l26 30v22l-26-14" {...line} fill="none" />
      <path d="M104 156c0 22 16 44 16 44s16-22 16-44Z" fill="#FF4141" />
      <path d="M78 178v18M162 178v18M94 190v14M146 190v14" {...line} opacity="0.45" />
    </>
  ),
  // broadcast signal
  result: (
    <>
      <circle cx="120" cy="112" r="30" {...panel} />
      <path d="m107 113 9 9 18-20" {...line} strokeWidth="4" fill="none" />
      <path d="M78 70a60 60 0 0 0 0 84M162 70a60 60 0 0 1 0 84" {...line} fill="none" opacity="0.8" />
      <path d="M58 50a88 88 0 0 0 0 124M182 50a88 88 0 0 1 0 124" {...line} fill="none" opacity="0.45" />
      <path d="M38 30a116 116 0 0 0 0 164M202 30a116 116 0 0 1 0 164" {...line} fill="none" opacity="0.2" />
    </>
  ),
};

export default function StepArt({ name }) {
  return (
    <svg viewBox="0 0 240 224" fill="none" aria-hidden="true" className="h-full w-full">
      <defs>
        <linearGradient id="art-panel" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3A2222" />
          <stop offset="1" stopColor="#120C0C" />
        </linearGradient>
      </defs>
      {art[name]}
    </svg>
  );
}
