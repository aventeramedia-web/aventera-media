'use client';

import { useState } from 'react';
import Link from 'next/link';
import LogoMark from './LogoMark';
import ServicesMenu from './ServicesMenu';

const services = [
  { href: '/launch-videos', label: 'Launch videos' },
  { href: '/podcasting', label: 'Podcasting' },
];

const navItem =
  'rounded-xl px-4 py-2 text-[15px] text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper';
const mobileItem = 'rounded-lg px-2 py-2.5 text-[15px] text-paper/80 hover:bg-paper/10';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-gradient-to-b from-charcoal/95 to-charcoal/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 md:px-10">
        <Link href="/#top" className="flex items-center gap-2">
          <LogoMark size="sm" />
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          <Link href="/#top" className={navItem}>
            Home
          </Link>
          <ServicesMenu items={services} triggerClass={navItem} />
          <Link href="/casestudies" className={navItem}>
            Case Studies
          </Link>
          <Link href="/about" className={navItem}>
            About
          </Link>
          <Link href="/contact" className={navItem}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://calendly.com/aventeramedia"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-gradient-to-br from-redBright to-wine px-5 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-transform hover:scale-[1.03] sm:inline-block"
          >
            Book a call
          </a>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`h-[2px] w-6 bg-paper transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-[2px] w-6 bg-paper transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-[2px] w-6 bg-paper transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-paper/10 bg-charcoal px-6 py-4 md:px-10 lg:hidden">
          <Link href="/#top" onClick={() => setOpen(false)} className={mobileItem}>
            Home
          </Link>
          <p className="px-2 pb-1 pt-2.5 text-[15px] text-paper/50">Services</p>
          {services.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`${mobileItem} ml-2 border-l border-paper/10 pl-4`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/casestudies" onClick={() => setOpen(false)} className={mobileItem}>
            Case Studies
          </Link>
          <Link href="/about" onClick={() => setOpen(false)} className={mobileItem}>
            About
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className={mobileItem}>
            Contact
          </Link>
          <a
            href="https://calendly.com/aventeramedia"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-gradient-to-br from-redBright to-wine px-5 py-2.5 text-center text-[15px] font-medium tracking-[-0.01em] text-paper"
          >
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
}
