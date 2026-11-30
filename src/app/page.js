import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone, PhoneCall, Search } from 'lucide-react';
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
    src: '/assets/neom-brand/face-edge-hardwood.jpg',
    alt: 'Dense hardwood panel block beside multi-ply cross-laminated edge sample'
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
          01. FULL-BLEED ARCHITECTURAL CINEMA HERO (100svh)
          ===================================================================== */}
      <section className="cinema-hero" aria-labelledby="home-hero-heading">
        <div className="cinema-hero__media">
          <img
            src="/assets/neom-real/neom-facility-overview.jpg"
            alt="NEOM Panels manufacturing hall with architectural rows of stacked engineered wood panels"
            width={1376}
            height={768}
            fetchPriority="high"
            className="cinema-hero__img"
          />
          <div className="cinema-hero__vignette" aria-hidden="true" />
        </div>

        <div className="cinema-hero__content">
          <div className="container">
            <span className="cinema-hero__eyebrow">
              {COMPANY_INFO.heroSubline}
            </span>

            <h1 id="home-hero-heading" className="cinema-hero__title">
              Engineering the <em>next generation</em> of wood panels.
            </h1>

            <div className="cinema-hero__bottom">
              <p className="cinema-hero__lead">
                NEOM Panels brings together engineered wood panel expertise, product development,
                manufacturing capabilities and market-oriented solutions across furniture, interior
                architecture and industrial packaging.
              </p>

              <div className="btn-group">
                <Link href="/products" className="btn btn-light">
                  Explore Panel Solutions
                  <ArrowRight size={15} />
                </Link>
                <Link href="/contact?category=Project+Supply" className="btn btn-outline-light">
                  Discuss a Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. BRAND PHILOSOPHY MANIFESTO (WARM RAW LINEN)
          ===================================================================== */}
      <section
        id="philosophy"
        className="section section-linen section-border-bottom"
        aria-labelledby="philosophy-heading"
      >
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'start', gap: '3.5rem' }}>
            <div>
              <span className="eyebrow">Who We Are</span>
              <h2 id="philosophy-heading" className="display-lg" style={{ marginBottom: 0 }}>
                Beyond products. Built around <em>panel expertise.</em>
              </h2>
            </div>

            <div>
              <p className="lead" style={{ marginBottom: '1.25rem' }}>
                NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company built around
                material knowledge, disciplined manufacturing coordination and long-term industry
                partnerships.
              </p>
              <p className="body-muted" style={{ marginBottom: '2rem' }}>
                From commercial plywood and hardwood panels to packing grade solutions and
                specialized engineered panel development, our work connects material research and
                production realities with the exacting demands of workshops, architects and
                industrial procurement teams.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '1.25rem',
                  paddingTop: '1.5rem',
                  marginBottom: '2rem',
                  borderTop: '1px solid var(--neom-rule)'
                }}
              >
                <div>
                  <span className="mono-label" style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--neom-brass)' }}>
                    01 · Research
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--neom-ink)', lineHeight: 1.5 }}>
                    Core composition, veneer science &amp; bonding systems.
                  </span>
                </div>
                <div>
                  <span className="mono-label" style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--neom-brass)' }}>
                    02 · Engineering
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--neom-ink)', lineHeight: 1.5 }}>
                    Application-led panel architecture &amp; calibration.
                  </span>
                </div>
                <div>
                  <span className="mono-label" style={{ display: 'block', marginBottom: '0.35rem', color: 'var(--neom-brass)' }}>
                    03 · Supply
                  </span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--neom-ink)', lineHeight: 1.5 }}>
                    Own &amp; partner production with phased commercial delivery.
                  </span>
                </div>
              </div>

              <div className="btn-group">
                <Link href="/about" className="text-link">
                  Discover NEOM Panels &amp; Leadership
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. CURATED MATERIAL PORTFOLIO GALLERY (WARM STONE)
          ===================================================================== */}
      <section
        id="portfolio"
        className="section section-stone section-border-bottom"
        aria-labelledby="portfolio-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Material Portfolio</span>
              <h2 id="portfolio-heading" className="display-lg" style={{ marginBottom: '0.6rem' }}>
                Engineered panels for furniture, <em>interiors</em> &amp; packaging.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Inspect each panel line by face veneer, multi-ply core construction and intended
                commercial application.
              </p>
            </div>
            <Link href="/products" className="text-link">
              View Full Catalogue
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3" style={{ marginBottom: '4rem' }}>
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
                      loading="lazy"
                    />
                  </Link>

                  <div className="gallery-plate-meta">
                    <span className="mono-label">
                      0{idx + 1} · {product.brand}
                    </span>
                    <span className="mono-label" style={{ color: 'var(--neom-forest)' }}>
                      {product.status}
                    </span>
                  </div>

                  <h3 className="gallery-plate-title">
                    <Link href={`/products/${product.slug}`}>{product.name}</Link>
                  </h3>

                  <p className="gallery-plate-desc">{product.shortDesc}</p>

                  <div className="gallery-plate-actions">
                    <Link href={`/products/${product.slug}`} className="text-link">
                      View Specifications <ArrowRight size={14} />
                    </Link>
                    <Link
                      href={`/contact?${product.enquiryParams}`}
                      className="mono-label"
                      style={{ color: 'var(--neom-ink)' }}
                    >
                      Enquire ↗
                    </Link>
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
                    padding: '0.4rem 0.75rem',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <img
                    src={COMPANY_INFO.starwoodLogo}
                    alt="STARWOOD brand logo"
                    width={124}
                    height={36}
                    loading="lazy"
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
                  <ArrowRight size={14} />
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
                  <ArrowRight size={14} />
                </Link>
                <Link href="/partnerships" className="text-link" style={{ marginLeft: '0.35rem' }}>
                  Partnerships &amp; Growth →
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
              <ArrowRight size={15} />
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
                <ArrowRight size={15} />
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
                  loading="lazy"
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
                    loading="lazy"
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
                    loading="lazy"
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
                Materials Intelligence <ArrowRight size={14} />
              </Link>
              <Link href="/blog" className="text-link">
                Company Blog <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="grid-split" style={{ alignItems: 'start', gap: '3rem' }}>
            {leadGuide && (
              <article className="editorial-lead-card">
                <span className="mono-label" style={{ color: 'var(--neom-brass)', display: 'block', marginBottom: '0.75rem' }}>
                  Featured Technical Guide · {leadGuide.readingTime}
                </span>
                <h3 className="display-md" style={{ marginBottom: '0.85rem' }}>
                  <Link href={`/materials-intelligence/${leadGuide.slug}`}>
                    {leadGuide.title}
                  </Link>
                </h3>
                <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                  {leadGuide.summary}
                </p>
                <div className="btn-group">
                  <Link href={`/materials-intelligence/${leadGuide.slug}`} className="btn btn-primary btn-sm">
                    Read Guide <ArrowRight size={14} />
                  </Link>
                  <Link href="/resources" className="text-link" style={{ marginLeft: '0.4rem' }}>
                    Technical Resources →
                  </Link>
                </div>
              </article>
            )}

            <div className="editorial-list">
              {recentPosts.map((post, i) => (
                <article key={post.slug} className="editorial-list-item">
                  <span className="mono-label" style={{ color: 'var(--neom-muted)' }}>
                    0{i + 1} · {post.category}
                  </span>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 400, margin: '0.35rem 0 0.35rem' }}>
                    <Link href={`/materials-intelligence/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h4>
                  <span className="mono-label" style={{ color: 'var(--neom-brass)' }}>
                    {post.readingTime} →
                  </span>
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
                  <ArrowUpRight size={15} />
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
                  className="text-link text-link--light"
                  style={{ marginLeft: '0.75rem' }}
                >
                  <PhoneCall size={14} />
                  WhatsApp Desk ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
