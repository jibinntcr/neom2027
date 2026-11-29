import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import {
  STARWOOD_TIERS,
  FUTURE_PORTFOLIO_CATEGORIES,
  CONTRACT_MANUFACTURING_PILLARS,
  COMPANY_INFO,
  getWhatsAppHref
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import ProductsExplorerClient from '@/components/ProductsExplorerClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Products & Panel Solutions | NEOM Panels',
  description:
    'Explore NEOM Panels’ portfolio of Commercial Plywood, Hardwood Panels, NEOM Packing Grade Plywood, STARWOOD (SELECT, SIGNATURE, SUPREME), Engineered Panel Development and Contract Manufacturing.',
  path: '/products'
});

export default function ProductsPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Products &amp; Panel Solutions</span>
          </nav>
          <span className="eyebrow">Products &amp; Panel Solutions</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            ENGINEERED PANEL SOLUTIONS FOR DIVERSE APPLICATIONS.
          </h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>
            Explore our portfolio of panel products, materials and product development capabilities
            across commercial, furniture, interior, packaging and industrial applications.
          </p>
          <div className="btn-group">
            <a href="#starwood" className="btn btn-gold btn-sm">
              STARWOOD Brand
            </a>
            <a href="#neom-packing-grade-plywood" className="btn btn-outline-light btn-sm">
              Packing Grade Plywood
            </a>
            <a href="#contract-manufacturing" className="btn btn-outline-light btn-sm">
              Contract Manufacturing
            </a>
            <a href="#future-portfolio" className="btn btn-outline-light btn-sm">
              Future Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* CORE PORTFOLIO EXPLORER */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Core Portfolio</span>
              <h2 className="display-md" style={{ marginBottom: '0.6rem' }}>
                COMMERCIAL, HARDWOOD, PACKAGING &amp; ENGINEERED PANELS
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Select any category below to inspect structured construction details, application
                suitability and enquiry pathways.
              </p>
            </div>
          </div>

          <ProductsExplorerClient />
        </div>
      </section>

      {/* STARWOOD BRAND SECTION (INTEGRATED PER SECTION 10) */}
      <section id="starwood" className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', marginBottom: '3.25rem' }}>
            <div>
              <span className="eyebrow">STARWOOD — The Plywood Specialist</span>
              <h2 className="display-lg" style={{ color: 'var(--white)', marginBottom: '0.75rem' }}>
                CRAFTED IN LAYERS. BUILT FOR PURPOSE.
              </h2>
              <p
                className="mono-label"
                style={{ color: 'var(--gold-400)', margin: '0 0 1.25rem' }}
              >
                EVERY LAYER MATTERS · NEOM PANELS → STARWOOD → SELECT / SIGNATURE / SUPREME
              </p>
              <p className="lead" style={{ margin: 0 }}>
                STARWOOD is a plywood-focused product brand within the NEOM Panels ecosystem—built
                around disciplined layer construction, verified grades and clear tier positioning for
                furniture, cabinetry and interior applications.
              </p>
            </div>

            <div
              style={{
                background: 'rgba(255,255,255,0.96)',
                padding: '2rem',
                borderRadius: '2px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.85rem',
                borderTop: '3px solid var(--gold-500)'
              }}
            >
              <img
                src={COMPANY_INFO.starwoodLogo}
                alt="STARWOOD brand logo"
                style={{ maxHeight: 74, width: 'auto', objectFit: 'contain' }}
              />
              <span className="mono-label" style={{ color: 'var(--forest-900)' }}>
                A PRODUCT BRAND OF NEOM PANELS PVT. LTD.
              </span>
            </div>
          </div>

          {/* 3 Tiers: SELECT / SIGNATURE / SUPREME */}
          <div className="grid-3">
            {STARWOOD_TIERS.map((tier, idx) => (
              <article
                key={tier.id}
                style={{
                  backgroundColor: 'var(--white)',
                  color: 'var(--charcoal-900)',
                  border: '1px solid rgba(199,168,111,0.45)',
                  borderTop: '3px solid var(--gold-500)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: 'var(--ivory-100)' }}>
                  <img
                    src={tier.image}
                    alt={tier.imageAlt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.65rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.6rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                      TIER 0{idx + 1}
                    </span>
                    <span className="status-badge status-available">{tier.status}</span>
                  </div>

                  <h3 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--forest-950)', marginBottom: '0.25rem' }}>
                    {tier.tier}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: 'var(--gold-600)',
                      margin: '0 0 0.85rem'
                    }}
                  >
                    {tier.subtitle}
                  </p>
                  <p className="body-muted" style={{ fontSize: '0.9rem', margin: '0 0 1rem' }}>
                    {tier.positioning}
                  </p>

                  <div
                    style={{
                      borderTop: '1px solid var(--ivory-200)',
                      paddingTop: '0.85rem',
                      marginBottom: '1rem',
                      display: 'grid',
                      gap: '0.55rem',
                      fontSize: '0.84rem'
                    }}
                  >
                    <div>
                      <strong style={{ color: 'var(--forest-950)' }}>Construction: </strong>
                      <span style={{ color: 'var(--charcoal-700)' }}>{tier.construction}</span>
                    </div>
                    <div>
                      <strong style={{ color: 'var(--forest-950)' }}>Grade &amp; Specs: </strong>
                      <span style={{ color: 'var(--charcoal-700)' }}>{tier.verifiedGrade}</span>
                    </div>
                  </div>

                  <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                    {tier.applications.map((a) => (
                      <li key={a} style={{ fontSize: '0.84rem' }}>
                        <span className="check-list-dot" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <Link href={tier.enquiryHref} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                      Enquire {tier.tier.replace('STARWOOD ', '')}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTRACT MANUFACTURING */}
      <section id="contract-manufacturing" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Contract Manufacturing</span>
              <h2 className="display-md" style={{ marginBottom: '0.75rem' }}>
                PRODUCT REQUIREMENTS. MANUFACTURING ALIGNMENT. COMMERCIAL OPPORTUNITY.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels explores product-specific manufacturing arrangements to align panel
                construction, specifications, market requirements and manufacturing capability.
              </p>
            </div>
            <div className="btn-group">
              <Link href="/contact?category=Contract+Manufacturing" className="btn btn-primary">
                Explore Contract Manufacturing
                <ArrowRight size={16} />
              </Link>
              <a
                href={getWhatsAppHref('manufacturing')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <PhoneCall size={15} />
                WhatsApp Desk
              </a>
            </div>
          </div>

          <div className="grid-3">
            {CONTRACT_MANUFACTURING_PILLARS.map((item, idx) => (
              <div key={item.title} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.6rem' }}>
                  0{idx + 1} / ARRANGEMENT
                </span>
                <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                  {item.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE PORTFOLIO — EXPLICIT STATUS LABELS */}
      <section id="future-portfolio" className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Developing &amp; Future Categories</span>
              <h2 className="display-md" style={{ marginBottom: '0.75rem' }}>
                FUTURE PORTFOLIO HORIZON
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                The categories below are under active research, evaluation or future roadmap
                planning. They are not presented as confirmed stock items until verified supply or
                manufacturing arrangements are established.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {FUTURE_PORTFOLIO_CATEGORIES.map((item) => (
              <div key={item.name} className="arch-card" style={{ padding: '1.45rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '0.75rem'
                  }}
                >
                  <h3 className="font-serif" style={{ fontSize: '1.3rem', margin: 0 }}>
                    {item.name}
                  </h3>
                  <span
                    className={`status-badge ${
                      item.status === 'Development'
                        ? 'status-development'
                        : item.status === 'Under Evaluation'
                          ? 'status-evaluation'
                          : 'status-future'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
