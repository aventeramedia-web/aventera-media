import Image from 'next/image';

const actions = [
  { label: 'Like', d: 'M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1Z' },
  { label: 'Comment', d: 'M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-5L10 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5ZM7.5 9h9M7.5 12h6' },
  { label: 'Save', d: 'M6.5 4h11v16L12 15.8 6.5 20V4Z' },
  { label: 'Share', d: 'M13.5 5.5 20.5 12l-7 6.5v-4c-5 0-8 1.300-10 4 .6-5.200 4-8.700 10-9.200V5.500Z' },
];

// A still from a clip beside the buttons people see on short videos. The icons are decoration.
export default function ClipCard({ src, hook, href }) {
  const Still = href ? 'a' : 'div';
  const link = href && { href, target: '_blank', rel: 'noopener noreferrer', tabIndex: -1, 'aria-hidden': true };

  return (
    <div className="flex items-end gap-3">
      <Still {...link} className="group relative aspect-[826/1122] min-w-0 flex-1 overflow-hidden rounded-2xl border border-paper/10 bg-black">
        <Image src={src} alt={`Clip: ${hook}`} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 40vw, 80vw" className={`object-cover ${href ? 'transition-transform duration-500 group-hover:scale-105' : ''}`} />
        {href && (
          <span className="absolute left-1/2 top-[74%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors group-hover:bg-redBright">
            <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 2.5v11l10-5.5-10-5.5Z" fill="currentColor" />
            </svg>
          </span>
        )}
      </Still>
      <div aria-hidden="true" className="flex w-12 shrink-0 flex-col items-center gap-3 pb-1">
        {actions.map((a) => (
          <div key={a.label} className="flex flex-col items-center gap-1">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/10 text-paper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={a.d} />
              </svg>
            </span>
            <span className="text-[10px] text-paper/60">{a.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
