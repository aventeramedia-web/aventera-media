import Link from 'next/link';
import LogoMark from './LogoMark';
import AskAI from './AskAI';
import BlobBackground from './BlobBackground';
import FooterLogo from './FooterLogo';

const columns = [
  {
    heading: 'Services',
    links: [
      { name: 'Podcasting', href: '/podcasting' },
      { name: 'Launch Videos', href: '/launch-videos' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { name: 'Case Studies', href: '/casestudies' },
      { name: 'Blog', href: '/blog' },
      { name: 'About', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { name: 'Book a call', href: 'https://calendly.com/aventeramedia' },
      { name: 'Instagram', href: 'https://www.instagram.com/aventeramedia?stkn=c3Q1YWQ3Nm11dGZ6' },
      { name: 'LinkedIn', href: 'https://www.linkedin.com/company/aventera-media/posts/?feedView=all' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-gradient-to-b from-charcoal to-black pt-16 text-paper/70 md:pt-24">
      <BlobBackground tone="dark" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-xs">
            {/* offsets the empty space built into the logo image */}
            <div className="-ml-9">
              <LogoMark size="sm" />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-paper/60">
              The Storytelling &amp; media arm you never had.
            </p>
            <a
              href="mailto:contact@aventeramedia.in"
              className="mt-3 inline-block text-sm text-paper/60 transition-colors hover:text-paper"
            >
              contact@aventeramedia.in
            </a>
            <AskAI label="Ask AI about us" className="mt-7" />
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 md:gap-x-16 lg:gap-x-24">
            {columns.map((c) => (
              <div key={c.heading}>
                <h4 className="text-sm font-medium text-paper">{c.heading}</h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.name}>
                      <Link
                        href={l.href}
                        {...(l.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        className="text-sm text-paper/60 transition-colors hover:text-paper"
                      >
                        {l.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-16 max-w-[1500px] px-4 md:mt-24 md:px-8">
        <FooterLogo />
      </div>

      <div className="relative z-10 mx-auto mt-8 max-w-6xl px-6 md:px-10">
        <div className="flex items-center justify-between gap-6 border-t border-paper/10 py-6 text-xs text-paper/50">
          <span>&copy; {new Date().getFullYear()} Aventera Media. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/aventeramedia?stkn=c3Q1YWQ3Nm11dGZ6"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-paper/50 transition-colors hover:text-redBright"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/aventera-media/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-paper/50 transition-colors hover:text-redBright"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="7.2" cy="7.5" r="1.15" fill="currentColor" />
                <path d="M7.2 10.8V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M11 17v-3.6c0-1.5 1-2.4 2.3-2.4s2.2.9 2.2 2.4V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M11 10.8V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
