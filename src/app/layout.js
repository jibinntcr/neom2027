import './globals.css';
import './architectural-ui.css';
import '../styles/aquae-biosphere.css';
import { Plus_Jakarta_Sans, Manrope } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NeomAssistant from '@/components/NeomAssistant';
import NeomPreloader from '@/components/NeomPreloader';
import PublicLayoutChrome from '@/components/PublicLayoutChrome';
import { getVerifiedContactDetails } from '@/lib/storage';
import {
  SITE_URL,
  OG_ASSET_ORIGIN,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_WIDTH,
  DEFAULT_OG_HEIGHT,
  CORE_SEO_KEYWORDS,
  toAbsoluteAssetUrl,
  getOrganizationJsonLd
} from '@/lib/seo';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap'
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap'
});

export const viewport = {
  themeColor: '#051318',
  width: 'device-width',
  initialScale: 1
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
    template: '%s | NEOM Panels'
  },
  description:
    'NEOM Panels Pvt. Ltd. is an engineered wood panel company built around material research, product development, panel engineering, manufacturing expertise, STARWOOD plywood and NEOM Packing Grade Plywood.',
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: 'NEOM Panels Pvt. Ltd.', url: SITE_URL }],
  creator: 'NEOM Panels Pvt. Ltd.',
  publisher: 'NEOM Panels Pvt. Ltd.',
  category: 'Engineered Wood Panels & Materials',
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: SITE_URL
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  openGraph: {
    title: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
    description:
      'Engineered for Excellence. Material research, product development, panel engineering, STARWOOD plywood, NEOM Packing Grade Plywood and contract manufacturing.',
    url: OG_ASSET_ORIGIN,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: toAbsoluteAssetUrl(DEFAULT_OG_IMAGE, OG_ASSET_ORIGIN),
        width: DEFAULT_OG_WIDTH,
        height: DEFAULT_OG_HEIGHT,
        type: 'image/jpeg',
        alt: 'NEOM Panels — Engineered Wood Panels & Manufacturing Facility'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
    description:
      'Engineered for Excellence. Architectural engineered wood panel solutions.',
    images: [
      {
        url: toAbsoluteAssetUrl(DEFAULT_OG_IMAGE, OG_ASSET_ORIGIN),
        alt: 'NEOM Panels — Engineered Wood Panels & Manufacturing Facility'
      }
    ]
  }
};

export default function RootLayout({ children }) {
  const contact = getVerifiedContactDetails();
  const orgJsonLd = getOrganizationJsonLd(contact);

  return (
    <html lang="en-IN" className={`${plusJakarta.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <PublicLayoutChrome>
          <NeomPreloader />
          <Navbar />
        </PublicLayoutChrome>
        <div id="main-content">{children}</div>
        <PublicLayoutChrome>
          <Footer />
          <NeomAssistant />
        </PublicLayoutChrome>
      </body>
    </html>
  );
}
