import './globals.css';
import './architectural-ui.css';
import '../styles/aquae-biosphere.css';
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
    'NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company built around material research, product development, panel engineering, manufacturing expertise, STARWOOD plywood and NEOM Packing Grade Plywood.',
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
      'Engineered for Excellence. India-origin engineered wood panel company.',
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
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
        />
      </head>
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
