// The glass card that sits over the photo at the top of a page.
export default function GlassCard({ id, title, note, children }) {
  return (
    <div id={id} className="scroll-mt-24 rounded-2xl border border-paper/15 bg-[#1a1a1a]/75 p-4 shadow-2xl backdrop-blur-xl md:p-6">
      <div className="flex items-center justify-between gap-4 px-2 pb-4 md:pb-5">
        <div className="text-base text-paper md:text-lg">{title}</div>
        {note && <div className="shrink-0 text-sm text-paper/60">{note}</div>}
      </div>
      <div className="overflow-hidden rounded-xl border border-paper/15">{children}</div>
    </div>
  );
}

export function BigValue({ value, label, className = 'text-7xl md:text-9xl' }) {
  return (
    <div className="px-5 py-7 text-center md:py-9">
      <p className={`font-heading font-semibold leading-none tracking-[-0.04em] text-paper ${className}`}>{value}</p>
      <p className="mt-3 text-base text-paper/70">{label}</p>
    </div>
  );
}

// Three columns. With `stack` they become rows on phones, for longer text.
export function Facts({ items, stack }) {
  return (
    <dl
      className={`grid border-t border-paper/15 divide-paper/15 ${
        stack ? 'divide-y md:grid-cols-3 md:divide-x md:divide-y-0' : 'grid-cols-3 divide-x'
      }`}
    >
      {items.map((f) => (
        <div key={f.label} className={`py-4 md:px-6 md:py-5 ${stack ? 'px-5' : 'px-3'}`}>
          <dt className="text-xs text-paper/60 md:text-sm">{f.label}</dt>
          <dd className={`mt-1 text-paper md:text-lg ${stack ? 'text-base' : 'text-sm'}`}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
