import localFont from 'next/font/local';
import './globals.css';

// Fonts are bundled so builds never depend on fetching from Google Fonts.
const archivo = localFont({
  src: './fonts/archivo-latin.woff2',
  weight: '500 900',
  variable: '--font-archivo',
  display: 'swap',
  preload: false, // no component uses font-display yet
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 600',
  variable: '--font-inter',
  display: 'swap',
});

const title = 'Aventera Media — content that gets you found';
const description =
  'Editing, podcast repurposing and content strategy for founders, podcasters and experts who want to show up like the authority they already are.';

// The share image comes from app/opengraph-image.png.
export const metadata = {
  metadataBase: new URL('https://www.aventeramedia.in'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Aventera Media',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
