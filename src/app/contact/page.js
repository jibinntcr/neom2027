import { Suspense } from 'react';
import Link from 'next/link';
import { Phone, Mail, Globe, MapPin, PhoneCall, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import ContactFormClient from '@/components/ContactFormClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Contact NEOM Panels | Business & Product Enquiries',
  description:
    'Connect with NEOM Panels Pvt. Ltd. for product enquiries, dealer & distributor partnerships, project supply, architect discussions, contract manufacturing or supplier introductions.',
  path: '/contact'
});

const WHATSAPP_CHANNELS = [
  { label: 'General Company & Product Enquiry', type: 'general' },
  { label: 'Engineered Wood Panel Products', type: 'product' },
  { label: 'NEOM Packing Grade Plywood', type: 'packing' },
  { label: 'Dealer / Distributor Partnership', type: 'dealer' },
  { label: 'Project Supply Requirement', type: 'project' },
  { label: 'Manufacturing & Contract Manufacturing', type: 'manufacturing' },
  { label: 'Architect & Interior Designer Desk', type: 'architect' }
];

export default function ContactPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>
          <span className="eyebrow">Contact NEOM Panels</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            LET&apos;S START A CONVERSATION.
          </h1>
          <p className="lead" style={{ margin: 0 }}>
            Whether you have a product enquiry, project requirement, dealership opportunity,
            manufacturing proposal or general business enquiry, connect with NEOM Panels.
          </p>
        </div>
      </section>

      {/* FORM + CONTACT DETAILS */}
      <section className="section section-ivory">
        <div className="container">
          <div className="grid-split-wide" style={{ alignItems: 'start' }}>
            {/* Left Sidebar: Official Details & WhatsApp Channels */}
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div className="arch-card" style={{ backgroundColor: 'var(--forest-950)', color: 'var(--white)', borderColor: 'var(--forest-950)' }}>
                <span className="mono-label" style={{ color: 'var(--gold-400)', marginBottom: '0.75rem' }}>
                  Official Contact Channels
                </span>
                <h2 className="font-serif" style={{ fontSize: '1.65rem', color: 'var(--white)', marginBottom: '1.25rem' }}>
                  NEOM Panels Pvt. Ltd.
                </h2>

                <div style={{ display: 'grid', gap: '1rem', fontSize: '0.94rem' }}>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--white)' }}
                  >
                    <Phone size={17} color="#C7A86F" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--white)' }}
                  >
                    <Mail size={17} color="#C7A86F" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(250,248,244,0.82)' }}>
                    <Globe size={17} color="#C7A86F" />
                    <span>www.neompanels.com</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(250,248,244,0.82)' }}>
                    <MapPin size={17} color="#C7A86F" />
                    <span>India (Domestic &amp; Prospective International Corridors)</span>
                  </div>
                </div>
              </div>

              <div className="arch-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.65rem' }}>
                  <PhoneCall size={17} color="#1A7F4B" />
                  <span className="mono-label" style={{ color: 'var(--forest-900)' }}>
                    WhatsApp Business Desks
                  </span>
                </div>
                <p className="body-muted" style={{ fontSize: '0.86rem', margin: '0 0 1rem' }}>
                  Start a context-specific conversation directly with our team on WhatsApp:
                </p>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {WHATSAPP_CHANNELS.map((ch) => (
                    <a
                      key={ch.type}
                      href={getWhatsAppHref(ch.type)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.65rem 0.85rem',
                        backgroundColor: 'var(--ivory-50)',
                        border: '1px solid var(--ivory-200)',
                        borderRadius: '2px',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        color: 'var(--forest-950)'
                      }}
                    >
                      <span>{ch.label}</span>
                      <ArrowUpRight size={14} color="#8D6D36" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Main Column: Full Enquiry Form */}
            <Suspense fallback={<div className="arch-card">Loading enquiry form…</div>}>
              <ContactFormClient />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
