import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Footer, Header } from '@/components/site';
import { company } from '@/content/company';
import { siteUrl } from '@/lib/env';
import './globals.css';

/** Served from this repo, so no page depends on a font service. */
const sans = localFont({ src: '../fonts/familjen-grotesk.woff2', weight: '400 700', variable: '--font', display: 'swap' });

const description = 'Cornelprime is a software company in Abuja. We design, build and run web and mobile products, the systems behind them and the cloud they live on.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Cornelprime | Software built from first principles', template: '%s | Cornelprime' },
  description,
  openGraph: { type: 'website', siteName: company.name, locale: 'en_NG', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Cornelprime. Software built from first principles.' }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#07231b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
