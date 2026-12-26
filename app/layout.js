import localFont from 'next/font/local';
import { site } from '@/lib/site';
import './globals.css';

// One typeface for everything.
const interTight = localFont({
  src: './fonts/inter-tight-latin.woff2',
  weight: '400 700',
  variable: '--font-inter-tight',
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
    <html lang="en" className={interTight.variable}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
