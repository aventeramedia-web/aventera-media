import Link from 'next/link';

const link = 'text-paper underline decoration-redBright/60 underline-offset-4 transition-colors hover:text-redBright';

// Turns [text](address) and **bold** into elements.
export function Inline({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
    const a = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (a) {
      return a[2].startsWith('/') ? (
        <Link key={i} href={a[2]} className={link}>
          {a[1]}
        </Link>
      ) : (
        <a key={i} href={a[2]} target="_blank" rel="noopener noreferrer" className={link}>
          {a[1]}
        </a>
      );
    }
    if (part.startsWith('**')) {
      return (
        <strong key={i} className="font-medium text-paper">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

const body = 'text-[17px] leading-relaxed text-paper/75';

function Block({ block: b }) {
  switch (b.type) {
    case 'h2':
      return (
        <h2
          id={b.id}
          className="scroll-mt-28 text-balance pt-8 text-2xl font-heading font-semibold leading-tight tracking-[-0.025em] text-paper md:text-3xl"
        >
          {b.text}
        </h2>
      );
    case 'h3':
      return <h3 className="pt-3 text-xl font-heading font-semibold tracking-[-0.02em] text-paper">{b.text}</h3>;
    case 'ul':
    case 'ol': {
      const List = b.type;
      return (
        <List className={`${body} space-y-2.5 pl-5 marker:text-redBright ${b.type === 'ul' ? 'list-disc' : 'list-decimal'}`}>
          {b.items.map((t) => (
            <li key={t} className="pl-1.5">
              <Inline text={t} />
            </li>
          ))}
        </List>
      );
    }
    case 'quote':
      return (
        <p
          className={`border-l-2 border-redBright pl-6 text-paper ${
            b.text.length > 160
              ? 'text-[17px] leading-relaxed'
              : 'text-xl font-heading font-semibold leading-snug tracking-[-0.02em] md:text-2xl'
          }`}
        >
          <Inline text={b.text} />
        </p>
      );
    case 'table':
      return (
        <div tabIndex={0} role="region" aria-label={`Table: ${b.head.filter(Boolean).join(', ')}`} className="overflow-x-auto rounded-2xl border border-paper/10">
          <table className="w-full min-w-[540px] text-left text-[15px] leading-relaxed">
            <thead className="bg-paper/5 text-paper">
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-paper/10 text-paper/70">
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (
                    <td key={i} className={`px-5 py-3.5 align-top ${i ? '' : 'text-paper'}`}>
                      <Inline text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p className={body}>
          <Inline text={b.text} />
        </p>
      );
  }
}

export default function ArticleBody({ blocks }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}
