import localFont from 'next/font/local';
import { site } from '@/lib/site';
import './globals.css';

// Body text uses Helvetica Neue / Helvetica where the device has it (see
// tailwind.config.js). Inter Tight is the bundled backup for everyone else, so
// it isn't preloaded: browsers fetch it only when it is needed.
const interTight = localFont({
  src: './fonts/inter-tight-latin.woff2',
  weight: '400 700',
  variable: '--font-inter-tight',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

// Headlines and card titles. Nohemi's licence (fonts/Nohemi-EULA.pdf) allows
// commercial use but not modifying the font file.
const nohemi = localFont({
  src: './fonts/Nohemi-Regular.woff2',
  weight: '400',
  variable: '--font-nohemi',
  display: 'swap',
});

// The line under each headline.
const outfit = localFont({
  src: './fonts/outfit-latin.woff2',
  weight: '100 900',
  variable: '--font-outfit',
  display: 'swap',
});

// The share image comes from app/opengraph-image.png. Each page sets its own
// title, description and canonical address with pageMetadata.
export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  // Proves site ownership to Bing Webmaster Tools. Keep it.
  verification: { other: { 'msvalidate.01': '07B09B8EDD4D26C87477B11D413A35CE' } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${interTight.variable} ${nohemi.variable} ${outfit.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
