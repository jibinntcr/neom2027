import Link from 'next/link';
import { PhoneCall } from 'lucide-react';
import { INDUSTRIES_LIST, COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Industries & Applications | NEOM Panels',
  description:
    'Materials for the industries that build, create and move — Construction & Building, Furniture Manufacturing, Interior & Design, Modular Furniture, Industrial Packaging, Commercial Projects and Project Supply.',
  path: '/industries'
});

const PROJECT_SUPPLY_PILLARS = [
  'Material selection',
  'Product specifications',
  'Quantity requirements',
  'Project schedules',
  'Procurement coordination',
  'Product availability',
  'Supplier/manufacturer coordination'
];

export default function IndustriesPage() {
  const byId = Object.fromEntries(INDUSTRIES_LIST.map((item) => [item.id, item]));
  const construction = byId['construction-building'];
  const furniture = byId['furniture-manufacturing'];
  const interior = byId['interior-design'];
  const modular = byId['modular-furniture'];
  const packaging = byId['industrial-packaging'];
  const commercial = byId['commercial-institutional'];
  const projectSupply = byId['project-supply'];

  return (
    <main>
      {/* HERO + DIRECT 7-ANCHOR INDEX */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>
              Industries &amp; Applications
            </span>
          </nav>

          <span className="eyebrow">Industries &amp; Applications</span>
          <h1 className="display-xl" style={{ marginBottom: '0.85rem', maxWidth: '22ch' }}>
            Materials for the industries that <em>build, create</em> and move.
          </h1>
          <p className="lead" style={{ marginBottom: '1.75rem' }}>
            Helping buyers, specifiers, manufacturers and project teams understand where NEOM
            Panels&apos; engineered wood materials and panel solutions fit best.
          </p>

          {/* Direct Jump Bar Retaining All 7 Anchors */}
          <nav className="mapp-filter-strip" aria-label="Jump to industry section" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {INDUSTRIES_LIST.map((ind) => (
              <a key={ind.id} href={`#${ind.id}`} className="chip-filter">
                <span style={{ color: 'var(--neom-brass-light)', marginRight: 6, fontSize: '0.76rem' }}>
                  {ind.index}
                </span>
                {ind.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 01 · CONSTRUCTION & BUILDING (Panel Installation & Site Schedule Split) */}
      {construction && (
        <section
          id="construction-building"
          className="section section-white section-border-bottom"
        >
          <div className="container">
            <div className="grid-split" style={{ alignItems: 'center' }}>
              <figure className="doc-figure">
                <img
                  src={construction.image}
                  alt={construction.imageAlt}
                  width={960}
                  height={640}
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Application Example · Building Fit-Outs:</strong> Interior partitions,
                  linings and site-specific joinery packages.
                </figcaption>
              </figure>

              <div>
                <span className="eyebrow">{construction.index} · Interior Elements &amp; Fit-Outs</span>
                <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                  {construction.title}
                </h2>
                <p className="lead" style={{ marginBottom: '0.75rem' }}>{construction.shortDesc}</p>
                <p className="body-muted" style={{ marginBottom: '1.25rem' }}>{construction.detail}</p>

                <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                  {construction.applications.map((app) => (
                    <li key={app}>
                      <span className="check-list-dot" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>

                <div className="btn-group">
                  <Link
                    href={`/contact?category=Project+Supply&product=${encodeURIComponent(construction.title)}`}
                    className="btn btn-primary btn-sm"
                  >
                    Discuss {construction.title} Requirements

                  </Link>
                  <Link href="/products/commercial-plywood" className="text-link">
                    Commercial Plywood Specs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02 · FURNITURE MANUFACTURING (Component & Exposed Core Triad Layout) */}
      {furniture && (
        <section
          id="furniture-manufacturing"
          className="section section-ivory section-border-bottom"
        >
          <div className="container">
            <div className="section-header">
              <div className="section-header-copy">
                <span className="eyebrow">{furniture.index} · Machined Components &amp; Carcasses</span>
                <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                  {furniture.title}
                </h2>
                <p className="lead" style={{ margin: 0 }}>{furniture.shortDesc}</p>
              </div>
              <Link
                href={`/contact?category=Product+Enquiry&product=${encodeURIComponent(furniture.title)}`}
                className="btn btn-primary btn-sm"
              >
                Discuss Furniture Materials
              </Link>
            </div>

            {/* 3-Frame Component + Edge + Face Layout */}
            <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
              <figure className="doc-figure">
                <img
                  src={furniture.image}
                  alt={furniture.imageAlt}
                  width={800}
                  height={600}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Application Example:</strong> CNC-routed furniture components and
                  workshop sub-assemblies.
                </figcaption>
              </figure>

              <figure className="doc-figure">
                <img
                  src="/assets/neom-brand/detail-edge-commercial.jpg"
                  alt="Multi-ply veneer core edge for screw holding and clean machining"
                  width={800}
                  height={600}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Core Integrity:</strong> Balanced cross-laminated plies for edge-banding
                  and fastener retention.
                </figcaption>
              </figure>

              <div className="arch-card" style={{ justifyContent: 'space-between' }}>
                <div>
                  <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 6, display: 'block' }}>
                    Workshop Suitability Scope
                  </span>
                  <p className="body-muted" style={{ marginBottom: '1rem' }}>{furniture.detail}</p>
                  <ul className="check-list">
                    {furniture.applications.map((app) => (
                      <li key={app} style={{ fontSize: '0.9rem' }}>
                        <span className="check-list-dot" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--neom-color-rule-subtle)' }}>
                  <Link href="/products/commercial-plywood" className="text-link">
                    Inspect Commercial Plywood &amp; STARWOOD
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03 & 04 · INTERIOR DESIGN (Finished Details) + MODULAR FURNITURE (Assembly) */}
      <section className="section section-white section-border-bottom">
        <div className="container" style={{ display: 'grid', gap: '3.5rem' }}>
          {interior && (
            <article id="interior-design" className="grid-split-wide" style={{ alignItems: 'center' }}>
              <div>
                <span className="eyebrow">{interior.index} · Finished Architectural Details</span>
                <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                  {interior.title}
                </h2>
                <p className="lead" style={{ marginBottom: '0.65rem' }}>{interior.shortDesc}</p>
                <p className="body-muted" style={{ marginBottom: '1.25rem' }}>{interior.detail}</p>
                <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                  {interior.applications.map((app) => (
                    <li key={app}>
                      <span className="check-list-dot" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
                <div className="btn-group">
                  <Link
                    href="/contact?category=Architect%2FDesigner"
                    className="btn btn-outline btn-sm"
                  >
                    Connect with Specification Desk
                  </Link>
                  <Link href="/products/hardwood-panels" className="text-link">
                    Hardwood Panels &amp; SUPREME
                  </Link>
                </div>
              </div>

              <figure className="doc-figure">
                <img
                  src={interior.image}
                  alt={interior.imageAlt}
                  width={960}
                  height={600}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Application Example · Interior Millwork:</strong> Wall panelling,
                  custom cabinetry and reception joinery matched to indoor exposure conditions.
                </figcaption>
              </figure>
            </article>
          )}

          <hr className="graphite-rule" style={{ margin: 0 }} />

          {modular && (
            <article id="modular-furniture" className="grid-split" style={{ alignItems: 'center' }}>
              <figure className="doc-figure">
                <img
                  src={modular.image}
                  alt={modular.imageAlt}
                  width={960}
                  height={600}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Application Example · Modular Assembly:</strong> Factory-cut kitchen
                  carcasses, tall wardrobes and precision storage modules.
                </figcaption>
              </figure>

              <div>
                <span className="eyebrow">{modular.index} · Precision Modular Assembly</span>
                <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                  {modular.title}
                </h2>
                <p className="lead" style={{ marginBottom: '0.65rem' }}>{modular.shortDesc}</p>
                <p className="body-muted" style={{ marginBottom: '1.25rem' }}>{modular.detail}</p>
                <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                  {modular.applications.map((app) => (
                    <li key={app}>
                      <span className="check-list-dot" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?category=Product+Enquiry&product=${encodeURIComponent(modular.title)}`}
                  className="btn btn-primary btn-sm"
                >
                  Discuss Modular Panel Supply
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 05 · INDUSTRIAL PACKAGING (Crate Construction & Dedicated Brand Plaque) */}
      {packaging && (
        <section
          id="industrial-packaging"
          className="section section-ivory section-border-bottom"
        >
          <div className="container">
            <div className="grid-split" style={{ alignItems: 'center' }}>
              <div>
                <div style={{ marginBottom: '1rem' }}>
                  <img
                    src={COMPANY_INFO.packingLogo}
                    alt="NEOM Packing Plywood brand mark"
                    width={210}
                    height={61}
                    decoding="async"
                    style={{ height: 46, width: 'auto' }}
                  />
                </div>
                <span className="eyebrow">{packaging.index} · Crate, Box &amp; Skid Construction</span>
                <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                  {packaging.title}
                </h2>
                <p className="lead" style={{ marginBottom: '0.65rem' }}>{packaging.shortDesc}</p>
                <p className="body-muted" style={{ marginBottom: '1.25rem' }}>{packaging.detail}</p>

                <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                  {packaging.applications.map((app) => (
                    <li key={app}>
                      <span className="check-list-dot" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>

                <div className="btn-group">
                  <Link
                    href="/products/neom-packing-grade-plywood"
                    className="btn btn-primary btn-sm"
                  >
                    Packing Grade Specifications
                  </Link>
                  <Link
                    href="/contact?category=Product+Enquiry&product=NEOM+Packing+Grade+Plywood"
                    className="btn btn-outline btn-sm"
                  >
                    Request Volume Quote
                  </Link>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '1rem' }}>
                <figure className="doc-figure">
                  <img
                    src="/assets/packing-plywood-showcase.jpg"
                    alt="Stacked packaging-grade plywood sheets beside an assembled wooden crate"
                    width={960}
                    height={600}
                    decoding="async"
                    style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                  />
                  <figcaption className="doc-figure-caption">
                    <strong>Crate &amp; Enclosure Construction:</strong> Packaging-grade multi-ply
                    sheets alongside a braced wooden transit case.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 06 · COMMERCIAL & INSTITUTIONAL PROJECTS (Fit-Outs & Documentation) */}
      {commercial && (
        <section
          id="commercial-institutional"
          className="section section-white section-border-bottom"
        >
          <div className="container">
            <div className="grid-split" style={{ alignItems: 'center' }}>
              <figure className="doc-figure">
                <img
                  src={commercial.image}
                  alt={commercial.imageAlt}
                  width={960}
                  height={600}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Application Example · Institutional &amp; Office Fit-Outs:</strong>{' '}
                  Boardrooms, hospitality interiors and educational facilities.
                </figcaption>
              </figure>

              <div>
                <span className="eyebrow">{commercial.index} · Turnkey &amp; Institutional Fit-Outs</span>
                <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                  {commercial.title}
                </h2>
                <p className="lead" style={{ marginBottom: '0.65rem' }}>{commercial.shortDesc}</p>
                <p className="body-muted" style={{ marginBottom: '1.25rem' }}>{commercial.detail}</p>

                <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                  {commercial.applications.map((app) => (
                    <li key={app}>
                      <span className="check-list-dot" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact?category=Institutional+Enquiry"
                  className="btn btn-outline btn-sm"
                >
                  Submit Institutional / Commercial Enquiry
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 07 · PROJECT SUPPLY & PROCUREMENT (Shown Through Verified Stock & Dispatch) */}
      {projectSupply && (
        <section id="project-supply" className="section section-forest">
          <div className="container">
            <div className="grid-split" style={{ alignItems: 'start', marginBottom: '2.25rem' }}>
              <div>
                <span className="eyebrow">{projectSupply.index} · Stock, Scheduling &amp; Dispatch</span>
                <h2
                  className="display-lg"
                  style={{ color: 'var(--neom-color-white)', marginBottom: '0.85rem' }}
                >
                  {projectSupply.title}
                </h2>
                <p className="lead" style={{ marginBottom: '1rem' }}>
                  {projectSupply.shortDesc} {projectSupply.detail}
                </p>
                <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                  Logistics, product availability, dispatch timelines and delivery arrangements are
                  confirmed specifically against verified project location, sheet volume and
                  production readiness.
                </p>
                <div className="btn-group">
                  <Link href="/contact?category=Project+Supply" className="btn btn-light">
                    Discuss Project Supply

                  </Link>
                  <a
                    href={getWhatsAppHref('project')}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message NEOM Project Desk on WhatsApp"
                    className="btn btn-outline-light mapp-wa-logo-btn"
                  >
                    <WhatsAppIcon size={18} />
                    <span className="mapp-hide-mobile">WhatsApp Project Desk</span>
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
                  Project Coordination Scope
                </span>
                <ul className="check-list">
                  {PROJECT_SUPPLY_PILLARS.map((item) => (
                    <li key={item}>
                      <span className="check-list-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verified NEOM Stock & Dispatch Imagery */}
            <div className="grid-2">
              <figure className="doc-figure" style={{ borderColor: 'rgba(247,245,239,0.2)' }}>
                <img
                  src="/assets/neom-real/neom-production-stacks.jpg"
                  alt="Organized multi-ply wood panel bundles staged in NEOM warehouse aisles"
                  width={960}
                  height={560}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Warehouse Stock &amp; Batch Staging:</strong> Calibrated bundles organized
                  by thickness and grade prior to order allocation.
                </figcaption>
              </figure>

              <figure className="doc-figure" style={{ borderColor: 'rgba(247,245,239,0.2)' }}>
                <img
                  src="/assets/neom-real/neom-dispatch-loading.jpg"
                  alt="Dispatch loading aisle and material handling bay"
                  width={960}
                  height={560}
                  decoding="async"
                  style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Dispatch Handling:</strong> Phased loading coordination aligned to
                  confirmed site or factory schedules.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
