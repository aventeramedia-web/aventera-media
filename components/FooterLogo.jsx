'use client';

import { useRef } from 'react';
import { dot, viewBox, word } from './logoPath';

// Oversized wordmark. A red glow follows the cursor or finger through the
// letters; the glow's position is set directly to avoid re-rendering.
export default function FooterLogo() {
  const svgRef = useRef(null);
  const glowRef = useRef(null);

  const move = (event) => {
    const matrix = svgRef.current?.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    glowRef.current.setAttribute('cx', p.x);
    glowRef.current.setAttribute('cy', p.y);
  };

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      role="img"
      aria-label="Aventera"
      onPointerEnter={move}
      onPointerDown={move}
      onPointerMove={move}
      className="footer-logo group block w-full"
    >
      <defs>
        <linearGradient id="footer-logo-base" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FBFAF7" stopOpacity="0.16" />
          <stop offset="1" stopColor="#FBFAF7" stopOpacity="0.04" />
        </linearGradient>
        <radialGradient id="footer-logo-glow" ref={glowRef} gradientUnits="userSpaceOnUse" cx="800" cy="130" r="340">
          <stop stopColor="#FF8A7A" />
          <stop offset="0.3" stopColor="#FF4141" />
          <stop offset="0.65" stopColor="#CC0202" stopOpacity="0.7" />
          <stop offset="1" stopColor="#5C0000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* catches the pointer between letters too */}
      <rect x="8" y="8" width="1584" height="247" fill="transparent" />
      {/* dashed outline: the black fill hides the lines where letter shapes overlap */}
      <path d={word} fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 5" />
      <path d={word} fill="#000000" />
      <path d={word} fill="url(#footer-logo-base)" />
      <path d={word} fill="url(#footer-logo-glow)" className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <path d={dot} className="footer-logo-dot" fill="#FF4141" />
    </svg>
  );
}
