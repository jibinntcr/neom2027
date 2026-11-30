import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import {
  GROWTH_ROADMAP_PHASES,
  MANUFACTURING_PARTNER_CATEGORIES,
  ARCHITECT_ENGAGEMENT_FEATURES,
  ECOSYSTEM_STAKEHOLDERS,
  getWhatsAppHref
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import DealerEnquiryFormClient from '@/components/DealerEnquiryFormClient';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Partnerships & Growth | NEOM Panels',
  description:
    'Growing through capability, built through partnerships. Explore NEOM Panels’ dealer & distributor partnerships, supplier onboarding, manufacturing partnerships and 5-phase growth roadmap.',
  path: '/partnerships'
});

const PARTNER_ROUTES = [
  {
    role: '01 · Channel & Trade',
    title: 'Dealers & Distributors',
    summary:
      'Discuss ongoing trade supply and regional representation across Commercial Plywood, STARWOOD tiers and NEOM Packing Grade Plywood.',
    ctaLabel: 'Open Dealer Application',
    href: '#dealer-enquiry'
  },
  {
    role: '02 · Raw Materials & Inputs',
    title: 'Suppliers & Raw Material Partners',
    summary:
      'Connect regarding timber veneers, core materials, resin systems, packaging consumables and documented supply partnerships.',
    ctaLabel: 'Submit Supplier Introduction',
    href: '/contact?category=Supplier'
  },
  {
    role: '03 · Production & OEM',
    title: 'Manufacturing & Contract Partners',
    summary:
      'Explore product-specific contract manufacturing, capacity alignment, private-label evaluation and technical collaboration.',
    ctaLabel: 'Explore Manufacturing Alignment',
    href: '#manufacturing-partnerships'
  }
];

export default function PartnershipsPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>
              Partnerships &amp; Growth
            </span>
          </nav>
          <span className="eyebrow">Partnerships &amp; Growth</span>
          <h1 className="display-xl" style={{ marginBottom: '0.85rem', maxWidth: '22ch' }}>
            Growing through capability, built through <em>partnerships.</em>
          </h1>
          <p className="lead" style={{ margin: 0 }}>
            NEOM Panels builds long-term relationships with trade dealers, raw-material suppliers,
            manufacturing partners, architects and project buyers.
          </p>
        </div>
      </section>

      {/* IMMEDIATE 3-WAY PARTNER ROUTING */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Choose Your Partnership Route</span>
              <h2 className="display-lg" style={{ marginBottom: '0.4rem' }}>
                Direct routes for dealers, suppliers and manufacturing partners.
              </h2>
            </div>
          </div>

          <div className="grid-3">
            {PARTNER_ROUTES.map((route) => (
              <article key={route.title} className="arch-card" style={{ justifyContent: 'space-between', gap: '1.25rem' }}>
                <div>
                  <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', marginBottom: 6 }}>
                    {route.role}
                  </span>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{route.title}</h3>
                  <p className="body-muted" style={{ margin: 0 }}>{route.summary}</p>
                </div>
                <div>
                  {route.href.startsWith('#') ? (
                    <a href={route.href} className="btn btn-primary btn-sm">
                      {route.ctaLabel} <ArrowRight size={14} />
                    </a>
                  ) : (
                    <Link href={route.href} className="btn btn-primary btn-sm">
                      {route.ctaLabel} <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DEALER & DISTRIBUTOR PARTNERSHIPS + FORM */}
      <section id="dealer-enquiry" className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="grid-split-wide">
            <div>
              <span className="eyebrow">Dealer &amp; Distributor Partnerships</span>
              <h2 className="display-lg" style={{ marginBottom: '0.85rem' }}>
                Building a dependable regional distribution network.
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                NEOM Panels develops relationships with dealers and distributors aligned with
                product availability, honest grade communication and sustainable trade growth.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                Share your market profile, current business and product interest using the form.
                Every application is reviewed directly by our commercial desk.
              </p>

              <div className="arch-card">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.6rem' }}>
                  What We Look For
                </span>
                <ul className="check-list">
                  <li>
                    <span className="check-list-dot" />
                    <span>Commitment to transparent product communication and customer support</span>
                  </li>
                  <li>
                    <span className="check-list-dot" />
                    <span>Established trade counter presence or focused regional market coverage</span>
                  </li>
                  <li>
                    <span className="check-list-dot" />
                    <span>Long-term alignment across STARWOOD and NEOM Packing Grade Plywood</span>
                  </li>
                </ul>
              </div>
            </div>

            <DealerEnquiryFormClient />
          </div>
        </div>
      </section>

      {/* MANUFACTURING & SUPPLIER PARTNERSHIPS */}
      <section id="manufacturing-partnerships" className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Manufacturing &amp; Supply Partnerships</span>
              <h2 className="display-lg" style={{ color: 'var(--neom-color-white)', marginBottom: '0.85rem' }}>
                Collaborating with manufacturers and raw-material suppliers.
              </h2>
              <p className="lead" style={{ marginBottom: '1.5rem' }}>
                NEOM Panels explores structured relationships with production facilities and raw
                material suppliers aligned with panel construction, pressing capability, quality
                expectations and commercial discipline.
              </p>
              <div className="btn-group">
                <Link href="/contact?category=Manufacturing+Partnership" className="btn btn-light">
                  Manufacturing Partnership Enquiry
                  <ArrowRight size={15} />
                </Link>
                <Link href="/contact?category=Supplier" className="btn btn-outline-light">
                  Supplier Introduction
                </Link>
                <a
                  href={getWhatsAppHref('manufacturing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-icon-btn--wa"
                  aria-label="Message Manufacturing Desk on WhatsApp"
                  title="WhatsApp Manufacturing Desk"
                >
                  <WhatsAppIcon size={19} />
                </a>
              </div>
            </div>

            <div className="arch-card-dark">
              <span
                className="mono-label"
                style={{
                  color: 'var(--neom-color-brass-text-light)',
                  display: 'block',
                  marginBottom: '0.85rem'
                }}
              >
                Select Partner Category to Pre-Fill Enquiry
              </span>
              <div className="grid-2" style={{ gap: '0.75rem' }}>
                {MANUFACTURING_PARTNER_CATEGORIES.map((cat, idx) => {
                  const categoryParam = cat.toLowerCase().includes('supplier') || cat.toLowerCase().includes('raw')
                    ? 'Supplier'
                    : 'Manufacturing Partnership';
                  return (
                    <Link
                      key={cat}
                      href={`/contact?category=${encodeURIComponent(categoryParam)}&product=${encodeURIComponent(cat)}`}
                      style={{
                        padding: '0.85rem 1rem',
                        border: '1px solid rgba(247,245,239,0.2)',
                        borderRadius: 3,
                        backgroundColor: 'rgba(255,255,255,0.04)',
                        color: 'var(--neom-color-white)',
                        fontSize: '0.9rem',
                        fontWeight: 600
                      }}
                    >
                      <span
                        style={{
                          color: 'var(--neom-color-brass-text-light)',
                          display: 'block',
                          fontSize: '0.72rem',
                          marginBottom: 3
                        }}
                      >
                        0{idx + 1}
                      </span>
                      {cat} →
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-PHASE GROWTH ROADMAP */}
      <section id="growth-roadmap" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Growth Roadmap</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Five disciplined phases of development.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Expansion paced by operational readiness, product depth and market validation across
                India and prospective international markets.
              </p>
            </div>
          </div>

          <div className="process-flow">
            {GROWTH_ROADMAP_PHASES.map((p) => (
              <div key={p.phase} className="process-step">
                <span className="process-step-num">{p.phase}</span>
                <h3 className="process-step-title">{p.title}</h3>
                <p className="process-step-desc" style={{ lineHeight: 1.55 }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT & ARCHITECT ENGAGEMENT */}
      <section id="architect-engagement" className="section section-ivory">
        <div className="container">
          <div className="grid-2">
            <div className="arch-card" style={{ justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 6, display: 'block' }}>
                  Project &amp; Institutional Procurement
                </span>
                <h2 style={{ fontSize: '1.45rem', marginBottom: '0.65rem' }}>
                  Project supply &amp; scheduled procurement
                </h2>
                <p className="body-muted" style={{ margin: 0 }}>
                  Designed for project customers, institutional buyers, procurement teams, builders,
                  contractors and furniture manufacturers seeking dependable material alignment and
                  phased delivery communication.
                </p>
              </div>
              <div>
                <Link href="/contact?category=Project+Supply" className="btn btn-primary btn-sm">
                  Discuss a Project Requirement <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="arch-card" style={{ justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 6, display: 'block' }}>
                  Architect &amp; Designer Desk
                </span>
                <h2 style={{ fontSize: '1.45rem', marginBottom: '0.65rem' }}>
                  Material information for design professionals
                </h2>
                <p className="body-muted" style={{ marginBottom: '1rem' }}>
                  Engaging architects, interior designers and consultants with honest construction
                  details, swatch requests and specification support.
                </p>
                <ul className="check-list" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
                  {ARCHITECT_ENGAGEMENT_FEATURES.slice(0, 6).map((f) => (
                    <li key={f} style={{ fontSize: '0.86rem' }}>
                      <span className="check-list-dot" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="btn-group">
                <Link href="/contact?category=Architect%2FDesigner" className="btn btn-outline btn-sm">
                  Connect with Specification Desk <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEOM PANELS INDUSTRY ECOSYSTEM */}
      <section id="ecosystem" className="section section-obsidian">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow eyebrow-light">The NEOM Panels Ecosystem</span>
              <h2 className="display-lg" style={{ color: 'var(--neom-linen)', marginBottom: '0.5rem' }}>
                Connecting material science with the entire <em>panel value chain.</em>
              </h2>
              <p className="body-muted" style={{ margin: 0, color: 'rgba(243, 239, 230, 0.72)' }}>
                NEOM Panels collaborates across eight core stakeholder groups—aligning timber
                sourcing, pressing expertise, trade networks and end-use specification.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1px',
              backgroundColor: 'var(--neom-hairline-dark)',
              border: '1px solid var(--neom-hairline-dark)'
            }}
          >
            {ECOSYSTEM_STAKEHOLDERS.map((stakeholder, idx) => (
              <div
                key={stakeholder.id}
                style={{
                  padding: '1.5rem 1.35rem',
                  backgroundColor: 'var(--neom-obsidian)'
                }}
              >
                <span
                  className="mono-label"
                  style={{ color: 'var(--neom-brass-light)', display: 'block', marginBottom: '0.5rem' }}
                >
                  {String(idx + 1).padStart(2, '0')} · {stakeholder.group}
                </span>
                <div style={{ fontSize: '1.02rem', fontWeight: 400, color: 'var(--neom-linen)' }}>
                  {stakeholder.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
