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
import { WhatsAppIcon } from '@/components/BrandIcons';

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
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>
              Products &amp; Panel Solutions
            </span>
          </nav>

          <div className="grid-split" style={{ alignItems: 'end', gap: '2rem' }}>
            <div>
              <span className="eyebrow">Products &amp; Panel Solutions</span>
              <h1 className="display-xl" style={{ marginBottom: '0.85rem' }}>
                Engineered panel solutions for <em>diverse</em> applications.
              </h1>
              <p className="lead" style={{ margin: 0 }}>
                Explore our portfolio of panel products, materials and product development
                capabilities across commercial, furniture, interior, packaging and industrial
                applications.
              </p>
            </div>

            <div className="btn-group">
              <a href="#starwood" className="btn btn-outline-light btn-sm">
                STARWOOD Tiers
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
        </div>
      </section>

      {/* CORE BROWSABLE PORTFOLIO EXPLORER */}
      <section className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Material Catalogue</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Commercial, hardwood, packaging and engineered panel solutions.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Filter by category or open any product page to inspect surface finish, exposed edge
                construction, specification parameters and datasheet requests.
              </p>
            </div>
          </div>

          <ProductsExplorerClient />
        </div>
      </section>

      {/* STARWOOD ENDORSED BRAND SECTION */}
      <section id="starwood" className="section section-white section-border-bottom">
        <div className="container">
          <div
            className="grid-split"
            style={{
              alignItems: 'center',
              marginBottom: '2.5rem',
              paddingBottom: '2rem',
              borderBottom: '1px solid var(--neom-color-rule-graphite)'
            }}
          >
            <div>
              <span className="eyebrow">Active Brand of NEOM Panels Pvt. Ltd.</span>
              <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                STARWOOD — Crafted in layers, built for purpose.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                STARWOOD is an endorsed plywood and engineered-board brand within the NEOM Panels
                ecosystem—organized across three clear tiers for furniture, cabinetry and
                architectural interiors.
              </p>
            </div>

            <div
              className="arch-card"
              style={{
                backgroundColor: 'var(--neom-color-paper)',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: '0.65rem'
              }}
            >
              <div
                style={{
                  background: 'var(--neom-color-white)',
                  border: '1px solid var(--neom-color-rule-graphite)',
                  padding: '0.85rem 1.5rem',
                  borderRadius: 4
                }}
              >
                <img
                  src={COMPANY_INFO.starwoodLogo}
                  alt="STARWOOD brand logo"
                  width={220}
                  height={63}
                  loading="lazy"
                  style={{ maxHeight: 58, width: 'auto' }}
                />
              </div>
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                NEOM Panels → STARWOOD → SELECT · SIGNATURE · SUPREME
              </span>
            </div>
          </div>

          {/* 3 Tiers: SELECT / SIGNATURE / SUPREME */}
          <div className="grid-3">
            {STARWOOD_TIERS.map((tier, idx) => (
              <article key={tier.id} className="media-card">
                <Link href={`/products/${tier.id}`} className="media-card-img">
                  <img
                    src={tier.image}
                    alt={tier.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                  />
                </Link>
                <div className="media-card-body">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <span className="mono-label">Tier 0{idx + 1}</span>
                    <span className="status-badge status-available">{tier.status}</span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.2rem' }}>
                    <Link href={`/products/${tier.id}`}>{tier.tier}</Link>
                  </h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: 'var(--neom-color-forest)',
                      margin: '0 0 0.75rem'
                    }}
                  >
                    {tier.subtitle}
                  </p>
                  <p className="body-muted" style={{ margin: '0 0 1rem' }}>
                    {tier.positioning}
                  </p>

                  <div
                    style={{
                      borderTop: '1px solid var(--neom-color-rule-subtle)',
                      paddingTop: '0.85rem',
                      marginBottom: '1rem',
                      fontSize: '0.86rem',
                      display: 'grid',
                      gap: '0.45rem'
                    }}
                  >
                    <div>
                      <strong>Construction: </strong>
                      <span style={{ color: 'var(--neom-color-text-secondary)' }}>
                        {tier.construction}
                      </span>
                    </div>
                    <div>
                      <strong>Grade: </strong>
                      <span style={{ color: 'var(--neom-color-text-secondary)' }}>
                        {tier.verifiedGrade}
                      </span>
                    </div>
                  </div>

                  <ul className="check-list" style={{ marginBottom: '1.35rem' }}>
                    {tier.applications.map((a) => (
                      <li key={a} style={{ fontSize: '0.86rem' }}>
                        <span className="check-list-dot" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="btn-group" style={{ marginTop: 'auto' }}>
                    <Link href={`/products/${tier.id}`} className="btn btn-primary btn-sm">
                      View Details <ArrowRight size={14} />
                    </Link>
                    <Link href={tier.enquiryHref} className="btn btn-outline btn-sm">
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTRACT MANUFACTURING */}
      <section id="contract-manufacturing" className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Contract Manufacturing</span>
              <h2 className="display-lg" style={{ marginBottom: '0.6rem' }}>
                Product requirements, manufacturing alignment and commercial coordination.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels coordinates product-specific manufacturing arrangements to align panel
                construction, specifications, market requirements and production capability.
              </p>
            </div>
            <div className="btn-group">
              <Link href="/contact?category=Contract+Manufacturing" className="btn btn-primary">
                Explore Contract Manufacturing
                <ArrowRight size={15} />
              </Link>
              <a
                href={getWhatsAppHref('manufacturing')}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-icon-btn--wa-solid"
                aria-label="Message Manufacturing Desk on WhatsApp"
                title="WhatsApp Manufacturing Desk"
              >
                <WhatsAppIcon size={19} />
              </a>
            </div>
          </div>

          <div className="grid-3">
            {CONTRACT_MANUFACTURING_PILLARS.map((item, idx) => (
              <div key={item.title} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.45rem' }}>
                  0{idx + 1} · Arrangement
                </span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE PORTFOLIO — EXPLICIT STATUS LABELS */}
      <section id="future-portfolio" className="section section-white">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Developing &amp; Evaluated Categories</span>
              <h2 className="display-lg" style={{ marginBottom: '0.6rem' }}>
                Future portfolio horizon.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                The categories below are under active research, evaluation or roadmap planning.
                They are not presented as confirmed stock items until verified supply or
                manufacturing arrangements are established.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {FUTURE_PORTFOLIO_CATEGORIES.map((item) => (
              <div key={item.name} className="arch-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '0.6rem'
                  }}
                >
                  <h3 style={{ fontSize: '1.15rem', margin: 0 }}>{item.name}</h3>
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
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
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
