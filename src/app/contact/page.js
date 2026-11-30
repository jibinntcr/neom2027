import { Suspense } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, PhoneCall, ArrowUpRight, Search } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import ContactFormClient from '@/components/ContactFormClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Contact NEOM Panels | Project, Product & Trade Enquiries',
  description:
    'Connect with NEOM Panels Pvt. Ltd. for product enquiries, project supply, dealer & distributor partnerships, architect discussions, contract manufacturing or supplier introductions.',
  path: '/contact'
});

const WHATSAPP_CHANNELS = [
  { label: 'Project Supply Requirement', type: 'project' },
  { label: 'Engineered Wood Panel Products', type: 'product' },
  { label: 'NEOM Packing Grade Plywood', type: 'packing' },
  { label: 'Dealer / Distributor Partnership', type: 'dealer' },
  { label: 'Manufacturing & Contract Manufacturing', type: 'manufacturing' },
  { label: 'Architect & Interior Designer Desk', type: 'architect' }
];

export default function ContactPage() {
  return (
    <main>
      {/* COMPACT PAPER HEADER — PRIORITISES FORM IMMEDIATELY ABOVE THE FOLD */}
      <section className="page-hero page-hero--paper" style={{ paddingBlock: '2rem 1.75rem' }}>
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-color-ink)', fontWeight: 600 }}>Contact &amp; Enquiry</span>
          </nav>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem'
            }}
          >
            <div>
              <span className="eyebrow">Commercial &amp; Specification Desk</span>
              <h1 className="display-lg" style={{ marginBottom: '0.35rem' }}>
                Discuss a panel specification, project BOQ or partnership.
              </h1>
              <p className="body-muted" style={{ margin: 0 }}>
                Select your enquiry type and product interest below, or contact our team directly on{' '}
                <a href={COMPANY_INFO.phoneHref} className="text-link">
                  {COMPANY_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <Link href="/track-enquiry" className="btn btn-outline btn-sm">
              <Search size={14} />
              Track Existing Enquiry
            </Link>
          </div>
        </div>
      </section>

      {/* FORM FIRST IN DOM & MOBILE ORDER, SUPPORTING CHANNELS BESIDE */}
      <section className="section-sm section-ivory">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 0.65fr)',
              gap: 'clamp(1.5rem, 3vw, 2.5rem)',
              alignItems: 'start'
            }}
            className="contact-priority-grid"
          >
            <style>{`
              @media (max-width: 980px) {
                .contact-priority-grid {
                  grid-template-columns: 1fr !important;
                }
              }
            `}</style>

            {/* Primary Column: Enquiry Form */}
            <Suspense fallback={<div className="arch-card">Loading enquiry form…</div>}>
              <ContactFormClient />
            </Suspense>

            {/* Secondary Sidebar: Direct Desk & Context-Specific WhatsApp */}
            <aside style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="arch-card" style={{ backgroundColor: 'var(--neom-color-deep-green)', color: 'var(--neom-color-white)', borderColor: 'var(--neom-color-deep-green)' }}>
                <span className="mono-label" style={{ color: 'var(--neom-color-brass-text-light)', marginBottom: '0.6rem' }}>
                  Direct Commercial Desk
                </span>
                <h2 style={{ fontSize: '1.35rem', color: 'var(--neom-color-white)', marginBottom: '1rem' }}>
                  NEOM Panels Pvt. Ltd.
                </h2>

                <div style={{ display: 'grid', gap: '0.85rem', fontSize: '0.94rem' }}>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--neom-color-white)', fontWeight: 600 }}
                  >
                    <Phone size={16} color="#CFA66A" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--neom-color-white)' }}
                  >
                    <Mail size={16} color="#CFA66A" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', color: 'rgba(247,245,239,0.82)', fontSize: '0.88rem' }}>
                    <MapPin size={16} color="#CFA66A" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>India · Domestic supply &amp; evaluated international corridors</span>
                  </div>
                </div>
              </div>

              <div className="arch-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <PhoneCall size={16} color="#10372B" />
                  <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                    WhatsApp Desks by Topic
                  </span>
                </div>
                <p className="body-muted" style={{ fontSize: '0.86rem', margin: '0 0 0.85rem' }}>
                  Open a pre-addressed WhatsApp message for quick questions:
                </p>
                <div style={{ display: 'grid', gap: '0.45rem' }}>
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
                        padding: '0.6rem 0.75rem',
                        backgroundColor: 'var(--neom-color-paper)',
                        border: '1px solid var(--neom-color-rule-graphite)',
                        borderRadius: 3,
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        color: 'var(--neom-color-ink)'
                      }}
                    >
                      <span>{ch.label}</span>
                      <ArrowUpRight size={14} color="#10372B" />
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
