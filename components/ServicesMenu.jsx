'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// Opens on hover with a mouse, and on click, tap or keyboard. Closes on
// Escape, on an outside click, or when focus moves elsewhere.
export default function ServicesMenu({ items, triggerClass }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const hover = (value) => (e) => {
    if (e.pointerType === 'mouse') setOpen(value);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !rootRef.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        // A mouse has already opened it by hovering, so a click keeps it open.
        // detail is 0 when the click comes from the keyboard.
        onClick={(e) => setOpen((v) => (e.detail > 0 && e.nativeEvent.pointerType === 'mouse' ? true : !v))}
        className={`${triggerClass} flex items-center gap-2 ${open ? 'bg-paper/10 text-paper' : ''}`}
      >
        Services
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* top padding bridges the gap so the menu stays open on the way down */}
      <div
        id="services-menu"
        className={`absolute left-0 top-full pt-3 transition-all duration-200 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        <ul className="w-56 rounded-2xl border border-paper/10 bg-[#0c0b0b] p-2 shadow-2xl shadow-black/60">
          {items.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-[15px] text-paper/80 transition-colors hover:bg-paper/10 hover:text-paper"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
