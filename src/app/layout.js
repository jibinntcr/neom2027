import './globals.css';
import './architectural-ui.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NeomAssistant from '@/components/NeomAssistant';
import PublicLayoutChrome from '@/components/PublicLayoutChrome';
import { getVerifiedContactDetails } from '@/lib/storage';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  CORE_SEO_KEYWORDS,
  getOrganizationJsonLd
} from '@/lib/seo';

export const viewport = {
  themeColor: '#103F2C',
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
    'NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company built around material research, product development, panel engineering, manufacturing expertise, contract manufacturing and commercial solutions.',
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
    canonical: '/'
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
      'Engineered Excellence, Designed for Spaces. Material research, product development, panel engineering, STARWOOD plywood, NEOM Packing Grade Plywood and contract manufacturing.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1400,
        height: 933,
        alt: 'NEOM Panels — Engineered Excellence, Designed for Spaces'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
    description:
      'Engineered Excellence, Designed for Spaces. India-origin engineered wood panel company.',
    images: [DEFAULT_OG_IMAGE]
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
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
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
