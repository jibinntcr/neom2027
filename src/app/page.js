import Link from 'next/link';
import { Phone, Search, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  COMPANY_INFO,
  PRODUCT_CATALOG,
  STARWOOD_TIERS,
  INDUSTRIES_LIST,
  getWhatsAppHref
} from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import ApplicationIndexBrowser from '@/components/ApplicationIndexBrowser';
import Hero3DShowcase from '@/components/Hero3DShowcase';
import WhoWeAreEditorial from '@/components/WhoWeAreEditorial';
import BiosphereProcessAccordion from '@/components/BiosphereProcessAccordion';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'NEOM Panels | Engineered Wood Panels & Sustainable Panel Solutions',
  description:
    'Engineering the next generation of sustainable wood panels. NEOM Panels Pvt. Ltd. brings together responsible timber utilization, material research, panel engineering, STARWOOD plywood, NEOM Packing Grade Plywood and contract manufacturing.',
  path: '/'
});

const FACE_EDGE_PLATES = {
  'commercial-plywood': {
    src: '/assets/neom-brand/face-edge-commercial.jpg',
    alt: 'Commercial plywood sanded top face veneer and balanced multi-ply exposed edge'
  },
  'hardwood-panels': {
    src: '/assets/neom-real/neom-hardwood-panels.jpg',
    alt: 'Dense hardwood plywood panel stacks arranged inside the NEOM manufacturing facility'
  },
  'neom-packing-grade-plywood': {
    src: '/assets/neom-brand/face-edge-packing.jpg',
    alt: 'NEOM Packing Grade Plywood multi-ply sheets beside an assembled wooden packing crate'
  }
};

const TELEMETRY_STATS = [
  {
    num: '04',
    unit: 'PANEL LINES',
    label: 'Commercial, Hardwood, STARWOOD & Packing Grade ecosystems'
  },
  {
    num: '07',
    unit: 'SECTORS',
    label: 'Furniture, interiors, construction, modular & industrial transit'
  },
  {
    num: '05',
    unit: 'QC STAGES',
    label: 'Veneer conditioning, cross-ply bonding, hot-pressing & calibration'
  },
  {
    num: '12·9·15',
    unit: 'UN SDG ALIGNED',
    label: 'Responsible yield, precision manufacturing & agro-forestry focus'
  }
];

const ESG_MATRIX_CELLS = [
  {
    code: 'UN SDG 12',
    metric: 'SDG 12',
    title: 'Responsible Consumption & Yield',
    desc: 'Cross-laminated multi-ply engineering extends furniture service life and reduces premature sheet replacement.'
  },
  {
    code: 'UN SDG 9',
    metric: 'SDG 9',
    title: 'Calibrated Industrial Innovation',
    desc: 'Multi-daylight hydraulic pressing and process verification across own and vetted partner facilities.'
  },
  {
    code: 'UN SDG 15',
    metric: 'SDG 15',
    title: 'Agro-Forestry Timber Stewardship',
    desc: 'Focused utilization of plantation and agro-forestry veneers engineered into high-strength structural cores.'
  },
  {
    code: 'TOLERANCE',
    metric: '±0.3MM',
    title: 'Calibrated Thickness Discipline',
    desc: 'Precision sanding eliminates on-site planing waste and improves CNC sheet Nesting efficiency.'
  },
  {
    code: 'RECOVERY',
    metric: 'CIRCULAR',
    title: 'Edge-Trim Waste Segregation',
    desc: 'Four-side square trimming off-cuts are segregated cleanly across production & conditioning floors.'
  },
  {
    code: 'GOVERNANCE',
    metric: 'HONESTY',
    title: 'Transparent Grade Specification',
    desc: 'Clear application-matched selection so interior, structural and packing grades are never mis-specified.'
  }
];

export default async function HomePage() {
  const allPosts = await getAllPosts();
  const leadGuide =
    allPosts.find((p) => p.slug === 'understanding-commercial-plywood-grades') ||
    allPosts[0] ||
    null;
  const recentPosts = allPosts
    .filter((p) => !leadGuide || p.slug !== leadGuide.slug)
    .slice(0, 3);

  const corePanelProducts = [
    PRODUCT_CATALOG.find((p) => p.id === 'commercial-plywood'),
    PRODUCT_CATALOG.find((p) => p.id === 'hardwood-panels'),
    PRODUCT_CATALOG.find((p) => p.id === 'neom-packing-grade-plywood')
  ].filter(Boolean);

  return (
    <main>
      {/* =====================================================================
          01. INTERACTIVE 3D EXPLODED WOOD-PANEL BIOSPHERE HERO
          ===================================================================== */}
      <Hero3DShowcase />

      {/* =====================================================================
          01B. 4-COLUMN ANTON BIOSPHERE TELEMETRY STRIP
          ===================================================================== */}
      <section className="aq-telemetry-strip" aria-label="NEOM engineering and sustainability metrics">
        <div className="container">
          <div className="aq-telemetry-grid">
            {TELEMETRY_STATS.map((item) => (
              <div key={item.unit} className="aq-telemetry-cell">
                <div className="aq-telemetry-top">
                  <span className="aq-telemetry-num">{item.num}</span>
                  <span className="aq-telemetry-unit">{item.unit}</span>
                </div>
                <p className="aq-telemetry-desc">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. BRAND PHILOSOPHY MANIFESTO (DEEP BIOSPHERE LIVING DOSSIER)
          ===================================================================== */}
      <WhoWeAreEditorial />

      {/* =====================================================================
          03. BOTANICAL SAGE-MINT TOPOGRAPHIC FIELD-SHEET PORTFOLIO
          ===================================================================== */}
      <section
        id="portfolio"
        className="section band-topopaper"
        aria-labelledby="portfolio-heading"
      >
        <span className="aq-corner-plus aq-corner-plus--tl" aria-hidden="true">+</span>
        <span className="aq-corner-plus aq-corner-plus--tr" aria-hidden="true">+</span>

        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 02 — MATERIAL PORTFOLIO · ENGINEERED TIMBER</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">04 CORE SYSTEMS</span>
          </div>

          <div className="section-header portfolio-header">
            <div className="section-header-copy">
              <h2 id="portfolio-heading" className="aq-poppins-h2" style={{ marginBottom: '0.65rem' }}>
                One ecosystem. Four engineered panel lines.
              </h2>
              <p className="body-muted" style={{ margin: 0, maxWidth: '60ch' }}>
                Inspect each sustainable wood panel line by rotary-sanded face veneer, cross-laminated
                core density and intended architectural or industrial service cycle.
              </p>
            </div>
            <Link href="/products" className="aq-line-btn">
              <span>View Full Catalogue</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3 portfolio-grid" style={{ marginBottom: '3.5rem' }}>
            {corePanelProducts.map((product, idx) => {
              const plate = FACE_EDGE_PLATES[product.id] || {
                src: product.image,
                alt: product.imageAlt
              };
              return (
                <article key={product.id} className="gallery-plate aq-paper-card">
                  <Link href={`/products/${product.slug}`} className="gallery-plate-media">
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      width={960}
                      height={720}
                      loading="eager"
                      decoding="async"
                    />
                    <span className="aq-plate-tag">SPEC 0{idx + 1}</span>
                  </Link>

                  <div className="gallery-plate-body">
                    <div className="gallery-plate-meta">
                      <span className="mono-label">
                        0{idx + 1} · {product.brand}
                      </span>
                      <span className="gallery-plate-status">
                        {product.status}
                      </span>
                    </div>

                    <h3 className="gallery-plate-title">
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h3>

                    <p className="gallery-plate-desc">{product.shortDesc}</p>

                    <div className="gallery-plate-actions">
                      <Link href={`/products/${product.slug}`} className="text-link">
                        View Specifications
                      </Link>
                      <Link
                        href={`/contact?${product.enquiryParams}`}
                        className="gallery-plate-enquire"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* STARWOOD & Engineered Panel Development Architectural Monograph Split */}
          <div className="monograph-split">
            <div className="monograph-panel monograph-panel--rainforest">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.4rem',
                  flexWrap: 'wrap'
                }}
              >
                <span className="aq-micro-mint">
                  ACTIVE BRAND · STRUCTURED TIERS
                </span>
                <div
                  style={{
                    background: '#FFFFFF',
                    padding: '0.38rem 0.78rem',
                    borderRadius: '8px',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <img
                    src={COMPANY_INFO.starwoodLogo}
                    alt="STARWOOD brand logo"
                    width={124}
                    height={36}
                    decoding="async"
                    style={{ height: 27, width: 'auto' }}
                  />
                </div>
              </div>

              <h3 className="aq-poppins-h3" style={{ color: 'var(--neom-ink-light)', marginBottom: '0.7rem' }}>
                STARWOOD — Three tiers of calibrated plywood clarity.
              </h3>
              <p style={{ color: 'var(--neom-dim-light)', marginBottom: '1.6rem', fontSize: '0.94rem' }}>
                Eliminating grade guesswork across everyday residential utility, balanced modular
                performance and demanding architectural millwork.
              </p>

              <div className="starwood-tier-strip">
                {STARWOOD_TIERS.map((tier) => (
                  <div key={tier.id} className="starwood-tier-row">
                    <span className="starwood-tier-name">{tier.tier}</span>
                    <span className="starwood-tier-sub">{tier.subtitle}</span>
                  </div>
                ))}
              </div>

              <div className="btn-group" style={{ marginTop: '1.85rem' }}>
                <Link href="/products#starwood" className="btn btn-mint btn-sm">
                  Explore STARWOOD Tiers
                </Link>
                <Link href="/brands/starwoods" className="btn btn-outline-light btn-sm">
                  Brand Overview
                </Link>
              </div>
            </div>

            <div className="monograph-panel monograph-panel--field">
              <span className="aq-micro-forest">CUSTOM &amp; CONTRACT ENGINEERING</span>
              <h3 className="aq-poppins-h3" style={{ marginBottom: '0.75rem', color: 'var(--neom-ink)' }}>
                Engineered Panel Development &amp; Contract Manufacturing.
              </h3>
              <p className="body-muted" style={{ marginBottom: '1.45rem', fontSize: '0.95rem' }}>
                For OEM furniture factories, institutional projects and private-label trade partners
                requiring tailored core densities, custom press schedules or specialized sustainable
                application grades.
              </p>

              <ul className="check-list" style={{ marginBottom: '1.9rem' }}>
                <li>
                  <span className="check-list-dot" />
                  <span>Application-driven core, veneer &amp; low-waste bonding formulation</span>
                </li>
                <li>
                  <span className="check-list-dot" />
                  <span>Contract manufacturing across vetted production facilities</span>
                </li>
                <li>
                  <span className="check-list-dot" />
                  <span>Structured commercial evaluation &amp; phased batch supply</span>
                </li>
              </ul>

              <div className="btn-group">
                <Link href="/products#engineered-panel-development" className="btn btn-primary btn-sm">
                  Development Scope
                </Link>
                <Link href="/partnerships" className="aq-line-btn" style={{ marginLeft: '0.35rem' }}>
                  <span>Partnerships &amp; Growth</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. LUSH RAINFOREST TOPOGRAPHIC INDUSTRIES BAND (#0c463b)
          ===================================================================== */}
      <section
        id="industries"
        className="section band-rainforest"
        aria-labelledby="industries-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 03 — INDUSTRIES &amp; APPLICATIONS · SECTOR MATRIX</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">07 SECTORS</span>
          </div>

          <div className="section-header">
            <div className="section-header-copy">
              <h2 id="industries-heading" className="aq-poppins-h2 aq-poppins-h2--light" style={{ marginBottom: '0.6rem' }}>
                Seven sectors shaped by <span className="aq-mint-span">sustainable performance.</span>
              </h2>
              <p className="aq-light-muted" style={{ margin: 0, maxWidth: '60ch' }}>
                Select an industry card below to inspect its panel specification context, or open
                the dedicated Industries directory for full sector schedules.
              </p>
            </div>
            <Link href="/industries" className="aq-line-btn aq-line-btn--light">
              <span>All Seven Industries</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <ApplicationIndexBrowser industries={INDUSTRIES_LIST} />
        </div>
      </section>

      {/* =====================================================================
          05. DEEP BIOSPHERE 5-STAGE EXPANDING PROCESS ACCORDION
          ===================================================================== */}
      <section
        id="craft"
        className="section band-biosphere"
        aria-labelledby="craft-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 04 — RESPONSIBLE CRAFT &amp; PROCESS DISCIPLINE</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">STAGES 01–05</span>
          </div>

          <div className="grid-split" style={{ marginBottom: '2.5rem', alignItems: 'end' }}>
            <div>
              <h2 id="craft-heading" className="aq-disp-h2" style={{ marginBottom: 0 }}>
                <span className="aq-disp-h2__white">FROM RESPONSIBLE VENEER</span>
                <span className="aq-disp-h2__mint">TO CALIBRATED DISPATCH.</span>
              </h2>
            </div>
            <div>
              <p style={{ color: 'var(--neom-dim-light)', marginBottom: '1.1rem', fontSize: '0.97rem' }}>
                Every NEOM sheet passes through five verifiable production stages—combining
                moisture-conditioned veneers, hydraulic hot-pressing and square-trimmed recovery.
              </p>
              <Link href="/about#manufacturing" className="aq-line-btn aq-line-btn--light">
                <span>Explore Manufacturing &amp; Six Capabilities</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <BiosphereProcessAccordion />
        </div>
      </section>

      {/* =====================================================================
          06. ESG & UN SDG SUSTAINABILITY ALIGNMENT MATRIX
          ===================================================================== */}
      <section
        id="sustainability"
        className="section band-biosphere-alt"
        aria-labelledby="sustainability-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 05 — SUSTAINABILITY &amp; CIRCULAR TIMBER STEWARDSHIP</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">ESG &amp; UN SDGs</span>
          </div>

          <div className="aq-esg-layout">
            <div className="aq-esg-copy">
              <h2 id="sustainability-heading" className="aq-poppins-h2 aq-poppins-h2--light">
                Built to support <span className="aq-mint-span">sustainable architecture</span> &amp; responsible procurement.
              </h2>
              <p className="aq-light-muted" style={{ marginBottom: '1.75rem' }}>
                In engineered wood, true sustainability comes from maximizing structural yield per
                log, eliminating premature furniture failure and maintaining strict process
                discipline across pressing and trimming lines.
              </p>

              <div className="aq-esg-pillars">
                <div className="aq-esg-pillar">
                  <span className="aq-esg-pillar__num">01</span>
                  <div>
                    <h3 className="aq-esg-pillar__title">Agro-Forestry &amp; Veneer Yield Discipline</h3>
                    <p className="aq-esg-pillar__desc">
                      Rotary-peeled plantation and agro-forestry timber engineered into balanced
                      0°/90° cores that deliver decades of interior stability.
                    </p>
                  </div>
                </div>

                <div className="aq-esg-pillar">
                  <span className="aq-esg-pillar__num">02</span>
                  <div>
                    <h3 className="aq-esg-pillar__title">Calibrated Accuracy &amp; Off-Cut Circularity</h3>
                    <p className="aq-esg-pillar__desc">
                      Tight thickness calibration reduces workshop sanding dust and waste, while
                      factory edge-trim streams are segregated for downstream recovery.
                    </p>
                  </div>
                </div>
              </div>

              <div className="btn-group" style={{ marginTop: '2rem' }}>
                <Link href="/responsibility" className="btn btn-mint btn-sm">
                  <span>Our Responsibility Framework</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link href="/materials-intelligence" className="aq-line-btn aq-line-btn--light">
                  <span>Material Specification Guides</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="aq-esg-matrix" aria-label="Sustainability and UN SDG alignment matrix">
              {ESG_MATRIX_CELLS.map((cell) => (
                <div key={cell.code} className="aq-esg-cell">
                  <div className="aq-esg-cell__top">
                    <span className="aq-esg-cell__code">{cell.code}</span>
                    <span className="aq-esg-cell__plus" aria-hidden="true">+</span>
                  </div>
                  <div className="aq-esg-cell__metric">{cell.metric}</div>
                  <h3 className="aq-esg-cell__title">{cell.title}</h3>
                  <p className="aq-esg-cell__desc">{cell.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. BOTANICAL FIELD-SHEET MATERIALS INTELLIGENCE & JOURNAL
          ===================================================================== */}
      <section
        id="intelligence"
        className="section band-topopaper band-topopaper--light"
        aria-labelledby="intelligence-heading"
      >
        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 06 — MATERIALS INTELLIGENCE &amp; FIELD NOTES</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">TECHNICAL LIBRARY</span>
          </div>

          <div className="section-header">
            <div className="section-header-copy">
              <h2 id="intelligence-heading" className="aq-poppins-h2" style={{ marginBottom: '0.5rem' }}>
                Technical notes for informed specification.
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <Link href="/materials-intelligence" className="aq-line-btn">
                <span>Materials Intelligence</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/blog" className="aq-line-btn">
                <span>Company Blog</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="journal-editorial-grid">
            {leadGuide && (
              <article className="editorial-lead-card journal-lead-card aq-paper-card">
                <Link href={`/materials-intelligence/${leadGuide.slug}`} className="journal-lead-card__media">
                  <img
                    src="/assets/neom-edu/mi-plywood-anatomy.jpg"
                    alt="Stepped cross-section of multi-ply engineered wood showing face veneer and alternating core plies"
                    width={960}
                    height={540}
                    loading="eager"
                    fetchPriority="low"
                    decoding="async"
                  />
                  <span className="journal-lead-card__badge">
                    Featured Technical Guide &middot; {leadGuide.readingTime}
                  </span>
                </Link>
                <div className="journal-lead-card__body">
                  <h3 className="display-md journal-lead-card__title">
                    <Link href={`/materials-intelligence/${leadGuide.slug}`}>
                      {leadGuide.title}
                    </Link>
                  </h3>
                  <p className="body-muted journal-lead-card__summary">
                    {leadGuide.summary}
                  </p>
                  <div className="btn-group journal-lead-card__actions">
                    <Link href={`/materials-intelligence/${leadGuide.slug}`} className="btn btn-primary btn-sm">
                      Read Guide
                    </Link>
                    <Link href="/resources" className="aq-line-btn">
                      <span>Technical Resources</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            <div className="editorial-list journal-editorial-list">
              {recentPosts.map((post, i) => (
                <article key={post.slug} className="editorial-list-item journal-editorial-item aq-paper-card">
                  <div className="journal-editorial-item__meta">
                    <span className="mono-label" style={{ color: 'var(--neom-muted)' }}>
                      0{i + 1} · {post.category}
                    </span>
                    <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                      {post.readingTime}
                    </span>
                  </div>
                  <h4 className="journal-editorial-item__title">
                    <Link href={`/materials-intelligence/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h4>
                  {post.summary && (
                    <p className="journal-editorial-item__excerpt">
                      {post.summary}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          08. BIOSPHERE RAINFOREST CLOSING ENQUIRY INVITATION
          ===================================================================== */}
      <section className="section band-rainforest-cta" aria-labelledby="closing-heading">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="aq-micro-mint" style={{ display: 'inline-block', marginBottom: '0.85rem' }}>
                START A PROJECT CONVERSATION
              </span>
              <h2 id="closing-heading" className="aq-disp-h2" style={{ marginBottom: '0.85rem' }}>
                <span className="aq-disp-h2__white">SPECIFY RESPONSIBLY.</span>
                <span className="aq-disp-h2__mint">BUILD FOR DECADES.</span>
              </h2>
              <p style={{ color: 'var(--neom-dim-light)', margin: 0, maxWidth: '54ch' }}>
                Share your application, nominal thickness, sheet volume and delivery city. Panel
                grade availability, dimensions and dispatch timelines are confirmed directly per
                enquiry.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', alignItems: 'flex-start' }}>
              <div className="btn-group">
                <Link href="/contact?category=Project+Supply" className="btn btn-mint">
                  <span>Project Supply Enquiry</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/track-enquiry" className="btn btn-outline-light">
                  <Search size={14} />
                  Track Enquiry
                </Link>
              </div>
              <div className="btn-group">
                <a href={COMPANY_INFO.phoneHref} className="aq-line-btn aq-line-btn--light">
                  <Phone size={14} />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppHref('Hello NEOM Panels, I would like to discuss a panel requirement.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-icon-btn--wa"
                  aria-label="Message NEOM Panels on WhatsApp"
                  title="WhatsApp NEOM Panels"
                >
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
