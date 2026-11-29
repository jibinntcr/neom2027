import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import {
  GROWTH_ROADMAP_PHASES,
  MANUFACTURING_PARTNER_CATEGORIES,
  ARCHITECT_ENGAGEMENT_FEATURES,
  getWhatsAppHref
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import DealerEnquiryFormClient from '@/components/DealerEnquiryFormClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Partnerships & Growth | NEOM Panels',
  description:
    'Growing through capability, built through partnerships. Explore NEOM Panels’ 5-phase growth roadmap, dealer & distributor partnerships, manufacturing partnerships, architect engagement and global outlook.',
  path: '/partnerships'
});

export default function PartnershipsPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Partnerships &amp; Growth</span>
          </nav>
          <span className="eyebrow">Partnerships &amp; Growth</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            GROWING THROUGH CAPABILITY. BUILT THROUGH PARTNERSHIPS.
          </h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>
            NEOM Panels is developing a business ecosystem through product understanding,
            manufacturing relationships, commercial partnerships, market development and long-term
            growth initiatives.
          </p>
          <div className="btn-group">
            <a href="#dealer-enquiry" className="btn btn-gold btn-sm">
              Become a Dealer/Distributor
            </a>
            <a href="#manufacturing-partnerships" className="btn btn-outline-light btn-sm">
              Manufacturing Partnerships
            </a>
            <a href="#architect-engagement" className="btn btn-outline-light btn-sm">
              Architects &amp; Designers
            </a>
          </div>
        </div>
      </section>

      {/* 5-PHASE GROWTH ROADMAP */}
      <section id="growth-roadmap" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Growth Roadmap</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                FIVE DISCIPLINED PHASES OF DEVELOPMENT.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Our expansion is structured around operational readiness, product depth and
                commercially realistic execution.
              </p>
            </div>
          </div>

          <div className="process-flow">
            {GROWTH_ROADMAP_PHASES.map((p) => (
              <div key={p.phase} className="process-step">
                <span className="process-step-num">{p.phase}</span>
                <h3 className="process-step-title" style={{ marginBottom: '0.5rem' }}>
                  {p.title}
                </h3>
                <p className="process-step-desc" style={{ lineHeight: 1.6 }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEALER & DISTRIBUTOR PARTNERSHIPS + FORM */}
      <section id="dealer-enquiry" className="section section-ivory">
        <div className="container">
          <div className="grid-split-wide">
            <div>
              <span className="eyebrow">Dealer &amp; Distributor Partnerships</span>
              <h2 className="display-md" style={{ marginBottom: '1rem' }}>
                BUILDING A DISTRIBUTION NETWORK.
              </h2>
              <p className="lead" style={{ marginBottom: '1.25rem' }}>
                NEOM Panels is interested in developing relationships with dealers and distributors
                aligned with product availability, market requirements, customer needs and
                sustainable business growth.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.75rem' }}>
                Share your market profile, current business and product interest using the form.
                Every application is reviewed directly by our commercial team.
              </p>

              <div className="arch-card" style={{ backgroundColor: 'var(--white)' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.6rem' }}>
                  What We Look For
                </span>
                <ul className="check-list">
                  <li>
                    <span className="check-list-dot" />
                    <span>Commitment to transparent product communication and customer service</span>
                  </li>
                  <li>
                    <span className="check-list-dot" />
                    <span>Established trade presence or focused regional market ambition</span>
                  </li>
                  <li>
                    <span className="check-list-dot" />
                    <span>Long-term commercial alignment across STARWOOD and Packing Grade Plywood</span>
                  </li>
                </ul>
              </div>
            </div>

            <DealerEnquiryFormClient />
          </div>
        </div>
      </section>

      {/* MANUFACTURING & SUPPLY PARTNERSHIPS */}
      <section id="manufacturing-partnerships" className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Manufacturing &amp; Supply Partnerships</span>
              <h2 className="display-md" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
                BUILDING RELATIONSHIPS WITH MANUFACTURERS.
              </h2>
              <p className="lead" style={{ marginBottom: '1.75rem' }}>
                NEOM Panels seeks to explore suitable business relationships with manufacturers and
                production partners aligned with product construction, manufacturing capability,
                quality expectations, market requirements and commercial objectives.
              </p>
              <div className="btn-group">
                <Link
                  href="/contact?category=Manufacturing+Partnership"
                  className="btn btn-gold"
                >
                  Discuss a Manufacturing Partnership
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={getWhatsAppHref('manufacturing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  <PhoneCall size={15} />
                  WhatsApp Manufacturing Desk
                </a>
              </div>
            </div>

            <div className="arch-card-dark">
              <span
                className="mono-label"
                style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '1rem' }}
              >
                Partner Enquiry Categories
              </span>
              <div className="grid-2" style={{ gap: '0.85rem' }}>
                {MANUFACTURING_PARTNER_CATEGORIES.map((cat, idx) => (
                  <Link
                    key={cat}
                    href={`/contact?category=Manufacturing+Partnership&product=${encodeURIComponent(cat)}`}
                    style={{
                      padding: '1rem',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '2px',
                      backgroundColor: 'rgba(255,255,255,0.03)',
                      color: 'var(--white)',
                      fontSize: '0.9rem',
                      fontWeight: 500
                    }}
                  >
                    <span
                      className="mono-label"
                      style={{ color: 'var(--gold-400)', display: 'block', fontSize: '0.66rem', marginBottom: 4 }}
                    >
                      0{idx + 1}
                    </span>
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT & ARCHITECT ENGAGEMENT */}
      <section id="architect-engagement" className="section section-white section-border-bottom">
        <div className="container">
          <div className="grid-2" style={{ gap: '2.5rem' }}>
            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.6rem' }}>
                Project &amp; Institutional Partnerships
              </span>
              <h2 className="font-serif" style={{ fontSize: '1.85rem', marginBottom: '0.85rem' }}>
                Project Supply &amp; Commercial Procurement
              </h2>
              <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                Designed for project customers, institutional buyers, procurement teams, builders,
                contractors and furniture manufacturers seeking dependable material alignment and
                accountable communication.
              </p>
              <div style={{ marginTop: 'auto' }}>
                <Link href="/contact?category=Project+Supply" className="btn btn-primary btn-sm">
                  Discuss a Project Requirement
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.6rem' }}>
                Architect &amp; Designer Engagement
              </span>
              <h2 className="font-serif" style={{ fontSize: '1.85rem', marginBottom: '0.85rem' }}>
                MATERIAL KNOWLEDGE FOR DESIGN PROFESSIONALS.
              </h2>
              <p className="body-muted" style={{ marginBottom: '1.25rem' }}>
                NEOM Panels aims to engage architects, interior designers, consultants and design
                professionals through material knowledge, product information, application
                understanding and project discussions.
              </p>
              <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                {ARCHITECT_ENGAGEMENT_FEATURES.map((f) => (
                  <li key={f} style={{ fontSize: '0.88rem' }}>
                    <span className="check-list-dot" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 'auto', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link href="/contact?category=Architect%2FDesigner" className="btn btn-primary btn-sm">
                  Connect with Specification Desk
                  <ArrowRight size={15} />
                </Link>
                <a
                  href={getWhatsAppHref('architect')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <PhoneCall size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL GROWTH */}
      <section className="section section-ivory">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">International Growth</span>
              <h2 className="display-md" style={{ marginBottom: '1rem' }}>
                INDIA ORIGIN. GLOBAL OUTLOOK.
              </h2>
              <p className="lead" style={{ marginBottom: '1.15rem' }}>
                NEOM Panels aims to explore growth opportunities beyond India through product and
                market understanding, manufacturing relationships, partner networks, export
                readiness and commercial evaluation.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.75rem' }}>
                Potential markets include the GCC and other international markets, subject to
                product fit, logistics, compliance, customer requirements and commercial viability.
              </p>
              <Link href="/contact?category=Strategic+Partnership" className="btn btn-outline">
                Explore International Collaboration
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid-2" style={{ gap: '1rem' }}>
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', border: '1px solid var(--ivory-200)' }}>
                <img
                  src="/assets/gcc-dubai.jpg"
                  alt="Dubai skyline representing prospective GCC expansion corridor"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', border: '1px solid var(--ivory-200)' }}>
                <img
                  src="/assets/gcc-riyadh.jpg"
                  alt="Riyadh architectural horizon representing prospective GCC markets"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
