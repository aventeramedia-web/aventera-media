import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    name: 'Podcasting',
    text: 'We handle end-to-end podcast production and turn every episode into weeks of distributable content.',
    bullets: ['Podcast editing & mixing', 'Multi-platform repurposing', 'Distribution strategy'],
    image: '/work/podcasting-moon.jpg',
    href: '/podcasting',
  },
  {
    name: 'Launch Videos',
    text: 'We script, storyboard and produce launch films that make founders and products impossible to ignore.',
    bullets: ['Ideation & scripting', 'Storyboard & shotlist', 'Full video production'],
    image: '/work/launch-rocket.jpg',
    href: '/launch-videos',
  },
];

// Both services as photo cards that fade to black behind the text.
export default function ServiceCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
      {services.map((s) => (
        <li key={s.href}>
          <Link
            href={s.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-paper/15 bg-black transition-colors hover:border-paper/30"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={s.image}
                alt=""
                fill
                sizes="(min-width: 768px) 560px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute -inset-px bg-[linear-gradient(to_bottom,transparent_45%,#000_100%)]" />
            </div>
            <div className="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
              <h3 className="text-2xl font-heading font-normal tracking-[-0.025em] text-paper md:text-3xl">{s.name}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-paper/70 md:text-[17px]">{s.text}</p>
              <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10 text-[15px] text-paper/80">
                {s.bullets.map((b) => (
                  <li key={b} className="py-3">
                    {b}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-paper/20 px-5 text-sm text-paper transition-colors group-hover:border-paper/50 group-hover:bg-paper/10">
                Learn more <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
