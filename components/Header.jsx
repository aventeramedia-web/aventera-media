'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import LogoMark from './LogoMark';
import ServicesMenu from './ServicesMenu';
import { calendly } from './ui';

const services = [
  { href: '/launch-videos', label: 'Launch videos' },
  { href: '/podcasting', label: 'Podcasting' },
];

const navItem =
  'rounded-full px-3.5 py-2 text-sm font-medium text-paper transition-colors hover:bg-paper/10';
const callButton = 'chevron items-center justify-center gap-2 rounded-full bg-gradient-to-br from-redBright to-wine font-medium text-paper transition hover:brightness-110';
const mobileItem = 'rounded-lg px-2 py-2.5 text-[15px] text-paper/80 hover:bg-paper/10';

// Clear over the top of the page, then a floating pill once you scroll.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pill = scrolled || open;

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 40);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 md:pt-6">
      <div
        className={`mx-auto flex items-center justify-between rounded-full transition-[max-width,padding,background-color] duration-300 ${
          pill ? 'max-w-[820px] bg-[#171514]/85 py-1.5 pl-3 pr-1.5 shadow-[0_0_0_1px_rgba(251,250,247,.12),0_8px_30px_rgba(0,0,0,.5)] backdrop-blur-xl' : 'max-w-6xl px-3 py-1.5 md:px-7'
        }`}
      >
        {/* the negative margin offsets the empty space built into the logo image */}
        <Link href="/#top" className={`flex items-center transition-[margin] duration-300 ${pill ? '-ml-5' : '-ml-9'}`}>
          <LogoMark size="sm" />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          <Link href="/#top" className={navItem}>
            Home
          </Link>
          <ServicesMenu items={services} triggerClass={navItem} />
          <Link href="/blog" className={navItem}>
            Blog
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
            href={calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`${callButton} hidden px-4 py-2 text-sm sm:inline-flex`}
          >
            Book a call
          </a>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`h-[2px] w-6 bg-paper transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-[2px] w-6 bg-paper transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-[2px] w-6 bg-paper transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav className="mx-auto mt-2 flex max-w-[820px] flex-col gap-1 rounded-3xl border border-paper/10 bg-[#171514] p-4 shadow-xl lg:hidden">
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
          <Link href="/blog" onClick={() => setOpen(false)} className={mobileItem}>
            Blog
          </Link>
          <Link href="/about" onClick={() => setOpen(false)} className={mobileItem}>
            About
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className={mobileItem}>
            Contact
          </Link>
          <a
            href={calendly}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={`${callButton} mt-2 flex px-5 py-2.5 text-[15px]`}
          >
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
}
