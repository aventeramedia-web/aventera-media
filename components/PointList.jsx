import { heading } from './ui';

// A heading over rows split by thin lines.
export default function PointList({ title, items }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      <ul className="mt-8 divide-y divide-paper/10 border-y border-paper/10">
        {items.map((p) => (
          <li key={p.title} className="py-5">
            <h3 className="text-lg leading-snug text-paper">{p.title}</h3>
            {p.text && <p className="mt-1 text-[15px] leading-relaxed text-paper/70">{p.text}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
