import Link from 'next/link';
import { Phone, Search } from 'lucide-react';
import {
  COMPANY_INFO,
  PRODUCT_CATALOG,
  STARWOOD_TIERS,
  PRODUCT_PROCESS_STEPS,
  INDUSTRIES_LIST,
  getWhatsAppHref
} from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import ApplicationIndexBrowser from '@/components/ApplicationIndexBrowser';
import Hero3DShowcase from '@/components/Hero3DShowcase';
import HeroCinemaSlider from '@/components/HeroCinemaSlider';
import WhoWeAreEditorial from '@/components/WhoWeAreEditorial';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
  description:
    'Engineering the next generation of wood panels. NEOM Panels Pvt. Ltd. brings together material research, product development, panel engineering, manufacturing expertise, STARWOOD plywood, NEOM Packing Grade Plywood and contract manufacturing.',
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
          01. INTERACTIVE 3D EXPLODED WOOD-PANEL HERO
          ===================================================================== */}
      <Hero3DShowcase />

      {/* =====================================================================
          02. BRAND PHILOSOPHY MANIFESTO (ARCHITECTURAL EDITORIAL DOSSIER)
          ===================================================================== */}
      <WhoWeAreEditorial />

      {/* =====================================================================
          02B. REFINED 4-SLIDE FACILITY & MATERIAL CINEMA SHOWCASE
          ===================================================================== */}
      <HeroCinemaSlider compact />

      {/* =====================================================================
          03. CURATED MATERIAL PORTFOLIO GALLERY (WARM STONE)
          ===================================================================== */}
      <section
        id="portfolio"
        className="section section-stone section-border-bottom"
        aria-labelledby="portfolio-heading"
      >
        <div className="container">
          <div className="section-header portfolio-header">
            <div className="section-header-copy">
              <span className="eyebrow">Material Portfolio</span>
              <h2 id="portfolio-heading" className="display-lg" style={{ marginBottom: '0.65rem' }}>
                Engineered panels for furniture, <em>interiors</em> &amp; packaging.
              </h2>
              <p className="body-muted" style={{ margin: 0, maxWidth: '58ch' }}>
                Inspect each panel line by face veneer, multi-ply core construction and intended
                commercial application.
              </p>
            </div>
            <Link href="/products" className="text-link">
              View Full Catalogue

            </Link>
          </div>

          <div className="grid-3 portfolio-grid" style={{ marginBottom: '4rem' }}>
            {corePanelProducts.map((product, idx) => {
              const plate = FACE_EDGE_PLATES[product.id] || {
                src: product.image,
                alt: product.imageAlt
              };
              return (
                <article key={product.id} className="gallery-plate">
                  <Link href={`/products/${product.slug}`} className="gallery-plate-media">
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      width={960}
                      height={720}
                      loading="eager"
                      decoding="async"
                    />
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

          {/* STARWOOD & Engineered Panel Development Architectural Monograph Strip */}
          <div className="monograph-split">
            <div className="monograph-panel monograph-panel--dark">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}
              >
                <span className="eyebrow eyebrow-light" style={{ marginBottom: 0 }}>
                  Active Brand · NEOM Panels
                </span>
                <div
                  style={{
                    background: '#FFFFFF',
                    padding: '0.4rem 0.78rem',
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
                    style={{ height: 28, width: 'auto' }}
                  />
                </div>
              </div>

              <h3 className="display-md" style={{ color: 'var(--neom-linen)', marginBottom: '0.75rem' }}>
                STARWOOD — <em>Three tiers</em> of structured plywood selection.
              </h3>
              <p style={{ color: 'rgba(243, 239, 230, 0.72)', marginBottom: '1.75rem', fontSize: '0.94rem' }}>
                Structured clarity across everyday utility, balanced performance and demanding
                architectural joinery.
              </p>

              <div className="starwood-tier-strip">
                {STARWOOD_TIERS.map((tier) => (
                  <div key={tier.id} className="starwood-tier-row">
                    <span className="starwood-tier-name">{tier.tier}</span>
                    <span className="starwood-tier-sub">{tier.subtitle}</span>
                  </div>
                ))}
              </div>

              <div className="btn-group" style={{ marginTop: '2rem' }}>
                <Link href="/products#starwood" className="btn btn-light btn-sm">
                  Explore STARWOOD Tiers

                </Link>
                <Link href="/brands/starwoods" className="btn btn-outline-light btn-sm">
                  Brand Overview
                </Link>
              </div>
            </div>

            <div className="monograph-panel monograph-panel--linen">
              <span className="eyebrow">Custom &amp; Contract Engineering</span>
              <h3 className="display-md" style={{ marginBottom: '0.75rem' }}>
                Engineered Panel <em>Development</em> &amp; Contract Manufacturing.
              </h3>
              <p className="body-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                For OEM furniture factories, institutional projects and private-label trade partners
                requiring tailored core constructions, custom press schedules or specialized
                application grades.
              </p>

              <ul className="check-list" style={{ marginBottom: '2rem' }}>
                <li>
                  <span className="check-list-dot" />
                  <span>Application-driven core, veneer &amp; bonding formulation</span>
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
                <Link href="/partnerships" className="text-link" style={{ marginLeft: '0.35rem' }}>
                  Partnerships &amp; Growth
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. INDUSTRIES & APPLICATIONS HAIRLINE DIRECTORY (WARM LINEN)
          ===================================================================== */}
      <section
        id="industries"
        className="section section-linen section-border-bottom"
        aria-labelledby="industries-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Industries &amp; Applications</span>
              <h2 id="industries-heading" className="display-lg" style={{ marginBottom: '0.6rem' }}>
                Seven sectors shaped by <em>material performance.</em>
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Select an industry below to inspect its application context, or open the dedicated
                Industries page for full sector details.
              </p>
            </div>
            <Link href="/industries" className="text-link">
              All Seven Industries

            </Link>
          </div>

          <ApplicationIndexBrowser industries={INDUSTRIES_LIST} />
        </div>
      </section>

      {/* =====================================================================
          05. OBSIDIAN FOREST CRAFT, PRESSING & SUPPLY CHAPTER
          ===================================================================== */}
      <section
        id="craft"
        className="section section-obsidian"
        aria-labelledby="craft-heading"
      >
        <div className="container">
          <div className="grid-split" style={{ marginBottom: '3.5rem', alignItems: 'end' }}>
            <div>
              <span className="eyebrow eyebrow-light">Manufacturing &amp; Process Discipline</span>
              <h2 id="craft-heading" className="display-lg" style={{ color: 'var(--neom-linen)', marginBottom: 0 }}>
                Inside the <em>pressing hall</em> and dispatch floor.
              </h2>
            </div>
            <div>
              <p style={{ color: 'rgba(243, 239, 230, 0.72)', marginBottom: '1.25rem', fontSize: '0.98rem' }}>
                Every sheet reflects controlled veneer conditioning, multi-daylight hydraulic
                hot-pressing and square-trimmed staging across NEOM&apos;s own and partner
                production lines.
              </p>
              <Link href="/about#manufacturing" className="text-link text-link--light">
                Explore Manufacturing &amp; Six Capabilities

              </Link>
            </div>
          </div>

          {/* Borderless Documentary Gallery Triptych */}
          <div className="obsidian-triptych" style={{ marginBottom: '4rem' }}>
            <figure className="obsidian-plate obsidian-plate--wide">
              <div className="obsidian-plate-img">
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Multi-daylight hydraulic hot-press line curing adhesive bonds across cross-laminated veneer layers"
                  width={1376}
                  height={768}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                />
              </div>
              <figcaption className="obsidian-plate-caption">
                <span>01 · Hydraulic Hot-Pressing</span>
                Controlled platen heat and pressure cure the resin bond across cross-laminated
                veneers for sheet flatness and internal integrity.
              </figcaption>
            </figure>

            <div className="obsidian-plate-stack">
              <figure className="obsidian-plate">
                <div className="obsidian-plate-img">
                  <img
                    src="/assets/neom-real/neom-production-stacks.jpg"
                    alt="Trimmed multi-ply plywood stacks staged in covered warehouse aisles"
                    width={960}
                    height={600}
                    loading="eager"
                    fetchPriority="low"
                    decoding="async"
                  />
                </div>
                <figcaption className="obsidian-plate-caption">
                  <span>02 · Conditioning &amp; Batch Review</span>
                  Trimmed panel bundles staged flat on level skids prior to thickness verification.
                </figcaption>
              </figure>

              <figure className="obsidian-plate">
                <div className="obsidian-plate-img">
                  <img
                    src="/assets/neom-real/neom-dispatch-loading.jpg"
                    alt="Internal warehouse loading bay and dispatch aisle"
                    width={960}
                    height={600}
                    loading="eager"
                    fetchPriority="low"
                    decoding="async"
                  />
                </div>
                <figcaption className="obsidian-plate-caption">
                  <span>03 · Dispatch Readiness</span>
                  Protected vehicle loading aligned to workshop, dealer and project delivery windows.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 5-Stage Architectural Process Strip */}
          <div className="process-flow process-flow--dark" aria-label="NEOM Panels five-stage process">
            {PRODUCT_PROCESS_STEPS.map((st) => (
              <div key={st.step} className="process-step">
                <span className="process-step-num">Stage {st.step}</span>
                <h3 className="process-step-title">{st.label}</h3>
                <p className="process-step-desc">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. MATERIALS INTELLIGENCE EDITORIAL & CLOSING INVITATION
          ===================================================================== */}
      <section
        id="intelligence"
        className="section section-linen section-border-bottom"
        aria-labelledby="intelligence-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Materials Intelligence &amp; Journal</span>
              <h2 id="intelligence-heading" className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Technical notes for <em>informed</em> specification.
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <Link href="/materials-intelligence" className="text-link">
                Materials Intelligence
              </Link>
              <Link href="/blog" className="text-link">
                Company Blog
              </Link>
            </div>
          </div>

          <div className="journal-editorial-grid">
            {leadGuide && (
              <article className="editorial-lead-card journal-lead-card">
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
                    <Link href="/resources" className="text-link">
                      Technical Resources
                    </Link>
                  </div>
                </div>
              </article>
            )}

            <div className="editorial-list journal-editorial-list">
              {recentPosts.map((post, i) => (
                <article key={post.slug} className="editorial-list-item journal-editorial-item">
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
          07. MINIMALIST CLOSING ENQUIRY INVITATION
          ===================================================================== */}
      <section className="section section-forest" aria-labelledby="closing-heading">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="eyebrow eyebrow-light">Start a Conversation</span>
              <h2 id="closing-heading" className="display-lg" style={{ color: 'var(--neom-linen)', marginBottom: '0.75rem' }}>
                Specify your next <em>panel requirement</em> with our team.
              </h2>
              <p style={{ color: 'rgba(243, 239, 230, 0.74)', margin: 0, maxWidth: '52ch' }}>
                Share your application, nominal thickness, quantity and delivery city. Product
                availability, dimensions and dispatch timelines are confirmed directly per enquiry.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', alignItems: 'flex-start' }}>
              <div className="btn-group">
                <Link href="/contact?category=Project+Supply" className="btn btn-light">
                  Project Supply Enquiry

                </Link>
                <Link href="/track-enquiry" className="btn btn-outline-light">
                  <Search size={14} />
                  Track Enquiry
                </Link>
              </div>
              <div className="btn-group">
                <a href={COMPANY_INFO.phoneHref} className="text-link text-link--light">
                  <Phone size={14} />
                  {COMPANY_INFO.phoneDisplay}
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
