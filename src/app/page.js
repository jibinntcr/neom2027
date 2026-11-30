import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone, PhoneCall, Search, FileText } from 'lucide-react';
import {
  COMPANY_INFO,
  PRODUCT_CATALOG,
  STARWOOD_TIERS,
  PRODUCT_PROCESS_STEPS,
  INDUSTRIES_LIST,
  CORE_CAPABILITIES,
  getWhatsAppHref
} from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import ApplicationIndexBrowser from '@/components/ApplicationIndexBrowser';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
  description:
    'Engineering the next generation of wood panels. NEOM Panels Pvt. Ltd. brings together material research, product development, panel engineering, manufacturing expertise, STARWOOD plywood, NEOM Packing Grade Plywood and contract manufacturing.',
  path: '/'
});

const FACE_EDGE_CROPS = {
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

const BUYER_SUPPLY_CHECKLIST = [
  {
    index: '01',
    title: 'Product or intended application',
    detail:
      'State whether panels are for furniture carcasses, modular cabinetry, interior fit-outs, or industrial packing crates and skids.'
  },
  {
    index: '02',
    title: 'Quantity & nominal thickness',
    detail:
      'Share estimated sheet counts by nominal thickness (mm) and standard or project-specific sheet dimensions.'
  },
  {
    index: '03',
    title: 'Delivery destination',
    detail:
      'Include the workshop, warehouse or project site city so transport protection and routing can be aligned.'
  },
  {
    index: '04',
    title: 'Required schedule',
    detail:
      'Indicate whether you need a single dispatch, recurring batch replenishment, or phased project deliveries.'
  }
];

export default async function HomePage() {
  const allPosts = await getAllPosts();
  const primaryGuide =
    allPosts.find((p) => p.slug === 'understanding-commercial-plywood-grades') ||
    allPosts[0] ||
    null;
  const secondaryPosts = allPosts
    .filter((p) => !primaryGuide || p.slug !== primaryGuide.slug)
    .slice(0, 2);

  const corePanelProducts = [
    PRODUCT_CATALOG.find((p) => p.id === 'commercial-plywood'),
    PRODUCT_CATALOG.find((p) => p.id === 'hardwood-panels'),
    PRODUCT_CATALOG.find((p) => p.id === 'neom-packing-grade-plywood')
  ].filter(Boolean);

  const developmentService = PRODUCT_CATALOG.find(
    (p) => p.id === 'engineered-panel-development'
  );

  return (
    <main>
      {/* =====================================================================
          SECTION 2: OPEN EDITORIAL HERO (WARM PAPER + 58% BOARD-EDGE PHOTO)
          Note: Proposed client-review headline ("Engineered wood panels for
          furniture, interiors and industrial packaging.") is tracked in handover;
          approved corporate headline is rendered in sentence case until sign-off.
          ===================================================================== */}
      <section className="editorial-hero" aria-labelledby="home-hero-heading">
        <div className="container">
          <div className="editorial-hero-grid">
            <div className="editorial-hero-copy">
              <span className="eyebrow">{COMPANY_INFO.heroSubline}</span>
              <h1 id="home-hero-heading" className="editorial-hero-title">
                Engineering the next generation of wood panels.
              </h1>
              <p className="editorial-hero-intro">
                From commercial plywood and hardwood panels to packing grade products and
                specialized engineered panel solutions, our focus is on understanding materials,
                developing products and connecting manufacturing expertise with evolving market
                requirements.
              </p>
              <div className="btn-group">
                <Link href="/products" className="btn btn-primary">
                  Explore panels
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact?category=Project+Supply" className="btn btn-outline">
                  Discuss a project
                </Link>
              </div>
            </div>

            <figure className="editorial-hero-figure">
              <div className="editorial-hero-frame">
                <picture>
                  <source
                    media="(max-width: 767px)"
                    srcSet="/assets/neom-brand/hero-material-selection-mobile.jpg"
                  />
                  <img
                    src="/assets/starwoods-brand-showcase.jpg"
                    alt="Multi-ply wood panel edges and hardwood sample blocks on a specification table with a brass Vernier calliper for scale"
                    width={1408}
                    height={768}
                    fetchPriority="high"
                  />
                </picture>
              </div>
              <figcaption className="caption-text">
                Panel face finish, exposed multi-ply veneer layers and calliper scale reference for
                material selection across furniture, interior joinery and packaging grades.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: PRODUCT RANGE (DIRECTLY BELOW HERO — SCANNABLE, NO CAROUSEL)
          ===================================================================== */}
      <section
        id="product-range"
        className="section section-white section-border-bottom"
        aria-labelledby="product-range-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Products &amp; Panel Solutions</span>
              <h2 id="product-range-heading" className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Select panels by construction, veneer finish and end-use.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                NEOM Panels brings together engineered wood panel expertise, product development and
                market-oriented solutions across commercial, hardwood and industrial packaging
                grades.
              </p>
            </div>
            <Link href="/products" className="text-link">
              View complete material catalogue <ArrowRight size={15} />
            </Link>
          </div>

          {/* 3 Core Physical Panel Categories: Consistent 4:3 Face-and-Edge Crops */}
          <div className="grid-3" style={{ marginBottom: '2rem' }}>
            {corePanelProducts.map((product) => {
              const media = FACE_EDGE_CROPS[product.id] || {
                src: product.image,
                alt: product.imageAlt
              };
              return (
                <article key={product.id} className="media-card">
                  <Link href={`/products/${product.slug}`} className="media-card-img">
                    <img
                      src={media.src}
                      alt={media.alt}
                      width={960}
                      height={720}
                    />
                  </Link>
                  <div className="media-card-body">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.55rem'
                      }}
                    >
                      <span className="mono-label">{product.brand}</span>
                      <span className="status-badge status-available">{product.status}</span>
                    </div>

                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h3>

                    <p className="body-muted" style={{ margin: '0 0 1.25rem', flex: 1 }}>
                      {product.shortDesc} {product.specs.construction}.
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                        paddingTop: '0.9rem',
                        borderTop: '1px solid var(--neom-color-rule-subtle)'
                      }}
                    >
                      <Link href={`/products/${product.slug}`} className="text-link">
                        Inspect specifications <ArrowRight size={14} />
                      </Link>
                      <Link
                        href={`/contact?${product.enquiryParams}`}
                        className="btn btn-outline btn-sm"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Endorsed Brand Relationship: STARWOOD + Engineered Panel Development Service */}
          <div className="grid-split" style={{ gap: '1.5rem', alignItems: 'stretch' }}>
            {/* STARWOOD Endorsed Portfolio Card */}
            <div
              className="arch-card"
              style={{
                backgroundColor: 'var(--neom-color-paper)',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    paddingBottom: '1rem',
                    marginBottom: '1rem',
                    borderBottom: '1px solid var(--neom-color-rule-graphite)'
                  }}
                >
                  <div>
                    <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                      Active Brand of NEOM Panels Pvt. Ltd.
                    </span>
                    <h3 style={{ fontSize: '1.3rem', margin: '0.2rem 0 0' }}>
                      STARWOOD — Tiered Plywood Selection
                    </h3>
                  </div>
                  <div
                    style={{
                      background: 'var(--neom-color-white)',
                      border: '1px solid var(--neom-color-rule-graphite)',
                      padding: '0.45rem 0.85rem',
                      borderRadius: 3
                    }}
                  >
                    <img
                      src={COMPANY_INFO.starwoodLogo}
                      alt="STARWOOD brand logo"
                      width={138}
                      height={40}
                      loading="lazy"
                      style={{ height: 32, width: 'auto' }}
                    />
                  </div>
                </div>

                <p className="body-muted" style={{ marginBottom: '1rem' }}>
                  STARWOOD organizes plywood and engineered-board selections under NEOM Panels&apos;
                  material guidance across three verified tiers:
                </p>

                <div style={{ display: 'grid', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  {STARWOOD_TIERS.map((t) => (
                    <div
                      key={t.id}
                      style={{
                        background: 'var(--neom-color-white)',
                        border: '1px solid var(--neom-color-rule-graphite)',
                        borderLeft: '3px solid var(--neom-color-forest)',
                        padding: '0.6rem 0.85rem',
                        borderRadius: 2,
                        fontSize: '0.88rem'
                      }}
                    >
                      <strong>{t.tier}</strong> — <span style={{ color: 'var(--neom-color-text-secondary)' }}>{t.subtitle}: {t.positioning}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="btn-group">
                <Link href="/products#starwood" className="btn btn-primary btn-sm">
                  Compare STARWOOD Tiers <ArrowRight size={14} />
                </Link>
                <Link href="/brands/starwoods" className="text-link">
                  STARWOOD Brand Overview
                </Link>
              </div>
            </div>

            {/* Engineered Panel Development & Contract Manufacturing Service */}
            {developmentService && (
              <div
                className="arch-card"
                style={{
                  backgroundColor: 'var(--neom-color-paper)',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      paddingBottom: '1rem',
                      marginBottom: '1rem',
                      borderBottom: '1px solid var(--neom-color-rule-graphite)'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                      Engineering &amp; Contract Service
                    </span>
                    <span className="status-badge status-development">Development Enquiry</span>
                  </div>

                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                    {developmentService.name} &amp; Contract Manufacturing
                  </h3>
                  <p className="body-muted" style={{ marginBottom: '1rem' }}>
                    {developmentService.description} NEOM Panels also coordinates product-specific
                    contract manufacturing and private-label evaluations where commercially viable.
                  </p>

                  <ul className="check-list" style={{ marginBottom: '1.25rem' }}>
                    {developmentService.applications.slice(0, 4).map((item) => (
                      <li key={item} style={{ fontSize: '0.88rem' }}>
                        <span className="check-list-dot" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="btn-group">
                  <Link
                    href={`/contact?${developmentService.enquiryParams}`}
                    className="btn btn-outline btn-sm"
                  >
                    Discuss Panel Development <ArrowUpRight size={14} />
                  </Link>
                  <Link href="/products#contract-manufacturing" className="text-link">
                    Contract Manufacturing Scope
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: BROWSE BY APPLICATION (7 INDUSTRIES + KEYBOARD/TOUCH PREVIEW)
          ===================================================================== */}
      <section
        id="browse-by-application"
        className="section section-ivory section-border-bottom"
        aria-labelledby="browse-app-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Industries &amp; Applications</span>
              <h2 id="browse-app-heading" className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Browse panel solutions by application and buyer workflow.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Select an industry to preview typical panel uses, or open any sector directly—from
                Project Supply and Industrial Packaging to Furniture Manufacturing.
              </p>
            </div>
            <Link href="/industries" className="text-link">
              View all seven industries <ArrowRight size={15} />
            </Link>
          </div>

          <ApplicationIndexBrowser industries={INDUSTRIES_LIST} />
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: INSIDE THE OPERATION (ESTABLISHING PHOTO + 2 PROCESS DETAILS)
          ===================================================================== */}
      <section
        id="inside-the-operation"
        className="section section-white section-border-bottom"
        aria-labelledby="operation-heading"
      >
        <div className="container">
          <div className="grid-split" style={{ marginBottom: '2.25rem', alignItems: 'end' }}>
            <div>
              <span className="eyebrow">Inside the Operation</span>
              <h2 id="operation-heading" className="display-lg" style={{ marginBottom: '0.75rem' }}>
                Beyond products—built around panel engineering and process coordination.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Our work spans material research, product development, panel engineering,
                manufacturing, contract manufacturing and commercial supply.
              </p>
            </div>
            <div>
              <p className="body-muted" style={{ margin: '0 0 1rem' }}>
                By understanding core composition, veneer characteristics, bonding systems and
                application needs, we coordinate production across NEOM&apos;s manufacturing
                foundation and vetted partner facilities with clear quality expectations.
              </p>
              <Link href="/about#manufacturing" className="text-link">
                Read about our manufacturing &amp; six core capabilities <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Distinct Documentary Triptych: 1 Wide Establishing + 2 Close Process Details */}
          <div className="operation-triptych" style={{ marginBottom: '2.25rem' }}>
            <figure className="doc-figure">
              <div style={{ flex: 1, minHeight: 320, background: 'var(--neom-color-ivory-muted)' }}>
                <img
                  src="/assets/neom-real/neom-facility-overview.jpg"
                  alt="Wide interior view of NEOM Panels production hall showing organized panel bundles on level floor aisles"
                  width={1376}
                  height={768}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <figcaption className="doc-figure-caption">
                <strong>Production hall &amp; organized panel staging:</strong> Panel batches are
                stacked flat on level floor skids inside a covered, daylight-lit hall so sheets stay
                dry, square and flat between conditioning, inspection and dispatch.
              </figcaption>
            </figure>

            <div className="operation-details-stack">
              <figure className="doc-figure">
                <div style={{ aspectRatio: '16 / 9', background: 'var(--neom-color-ivory-muted)' }}>
                  <img
                    src="/assets/neom-real/neom-hot-press-machinery.jpg"
                    alt="Multi-daylight hydraulic hot-press line used to cure adhesive bonds across veneer layers"
                    width={1376}
                    height={768}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <figcaption className="doc-figure-caption">
                  <strong>Multi-daylight hydraulic hot-pressing:</strong> Controlled platen heat and
                  pressure cure the resin bond across cross-laminated veneers—determining internal
                  bond integrity and sheet flatness.
                </figcaption>
              </figure>

              <figure className="doc-figure">
                <div style={{ aspectRatio: '16 / 9', background: 'var(--neom-color-ivory-muted)' }}>
                  <img
                    src="/assets/neom-real/neom-packing-plywood-production.jpg"
                    alt="Pressed multi-ply plywood stacks staged beside green pressing equipment for cooling and dimensional trimming"
                    width={1376}
                    height={768}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <figcaption className="doc-figure-caption">
                  <strong>Post-press conditioning &amp; batch review:</strong> Freshly pressed
                  sheets rest on ventilated spacers before edge trimming and thickness verification
                  for packaging and commercial orders.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 5 Verified Product & Manufacturing Coordination Stages */}
          <div className="process-flow" aria-label="NEOM Panels five-stage engineering and production flow">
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
          SECTION 6: SUPPLY AND DISPATCH (BUYER PREPARATION & PROJECT QUALIFICATION)
          ===================================================================== */}
      <section
        id="supply-and-dispatch"
        className="section section-ivory section-border-bottom"
        aria-labelledby="supply-heading"
      >
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Supply &amp; Dispatch Readiness</span>
              <h2 id="supply-heading" className="display-lg" style={{ marginBottom: '0.85rem' }}>
                Planning quantities, batch availability and site or workshop delivery.
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                NEOM Panels works directly with procurement teams, furniture manufacturers, packing
                businesses and trade dealers across India—while systematically evaluating
                international corridors subject to compliance and logistics viability.
              </p>

              {/* Mandatory Approved Qualification */}
              <div
                style={{
                  background: 'var(--neom-color-white)',
                  border: '1px solid var(--neom-color-rule-graphite)',
                  borderLeft: '3px solid var(--neom-color-brass-accent)',
                  padding: '0.95rem 1.15rem',
                  borderRadius: 3,
                  marginBottom: '1.5rem',
                  fontSize: '0.9rem',
                  color: 'var(--neom-color-ink)'
                }}
              >
                <strong>Availability &amp; Delivery Qualification:</strong> Product availability,
                nominal thicknesses, sheet dimensions, batch lead times and delivery arrangements
                are confirmed specifically for each enquiry against verified order volume and
                destination.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.5rem' }}>
                <figure className="doc-figure">
                  <img
                    src="/assets/neom-real/neom-production-stacks.jpg"
                    alt="Square-trimmed panel bundles staged in warehouse stock aisles"
                    width={960}
                    height={600}
                    loading="lazy"
                    style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                  />
                  <figcaption className="doc-figure-caption" style={{ fontSize: '0.8rem', padding: '0.65rem 0.8rem' }}>
                    Trimmed panel bundles staged for batch allocation and order review.
                  </figcaption>
                </figure>

                <figure className="doc-figure">
                  <img
                    src="/assets/neom-real/neom-dispatch-loading.jpg"
                    alt="Internal warehouse loading bay and material handling aisle"
                    width={960}
                    height={600}
                    loading="lazy"
                    style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                  />
                  <figcaption className="doc-figure-caption" style={{ fontSize: '0.8rem', padding: '0.65rem 0.8rem' }}>
                    Material handling and dispatch bay staging prior to vehicle loading.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right: What to Have Ready for a Fast Quotation */}
            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.4rem' }}>
                Project &amp; Trade Procurement Checklist
              </span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                Four details to have ready when you enquire
              </h3>
              <p className="body-muted" style={{ marginBottom: '1.25rem' }}>
                Sharing these practical details helps our commercial and engineering team confirm
                suitable grades and realistic dispatch schedules promptly:
              </p>

              <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.5rem' }}>
                {BUYER_SUPPLY_CHECKLIST.map((item) => (
                  <div
                    key={item.index}
                    style={{
                      paddingBottom: '0.85rem',
                      borderBottom: '1px solid var(--neom-color-rule-subtle)'
                    }}
                  >
                    <div style={{ fontWeight: 600, color: 'var(--neom-color-ink)', fontSize: '0.96rem' }}>
                      <span style={{ color: 'var(--neom-color-forest)', marginRight: '0.45rem' }}>
                        {item.index}.
                      </span>
                      {item.title}
                    </div>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: 'var(--neom-color-text-secondary)' }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="btn-group">
                <Link href="/contact?category=Project+Supply" className="btn btn-primary">
                  Start Project Supply Enquiry
                  <ArrowRight size={15} />
                </Link>
                <Link href="/partnerships#dealer-enquiry" className="btn btn-outline">
                  Dealer / Trade Supply
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: KNOWLEDGE AND CREDIBILITY (EVIDENCE-TIED RESOURCES)
          ===================================================================== */}
      <section
        id="knowledge-and-credibility"
        className="section section-white section-border-bottom"
        aria-labelledby="knowledge-heading"
      >
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Materials Intelligence &amp; Verified Documentation</span>
              <h2 id="knowledge-heading" className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Practical material guidance tied directly to panel selection.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Rather than generic counters or unverified badges, NEOM Panels publishes technical
                selection guides, structured governance responsibilities and product-attributed
                specification sheets.
              </p>
            </div>
            <div className="btn-group">
              <Link href="/materials-intelligence" className="text-link">
                Materials Intelligence <ArrowRight size={14} />
              </Link>
              <Link href="/blog" className="text-link" style={{ marginLeft: '0.5rem' }}>
                Company Blog <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="grid-split" style={{ alignItems: 'stretch' }}>
            {/* Featured Materials Intelligence Resource Linked Directly to Relevant Product */}
            {primaryGuide && (
              <article className="arch-card" style={{ justifyContent: 'space-between' }}>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <span className="status-badge status-available">Featured Technical Guide</span>
                    <span className="mono-label">{primaryGuide.readingTime}</span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', marginBottom: '0.55rem' }}>
                    <Link href={`/materials-intelligence/${primaryGuide.slug}`}>
                      {primaryGuide.title}
                    </Link>
                  </h3>

                  <p className="body-muted" style={{ marginBottom: '1rem' }}>
                    {primaryGuide.summary}
                  </p>

                  {Array.isArray(primaryGuide.keyTakeaways) && (
                    <ul className="check-list" style={{ marginBottom: '1.25rem' }}>
                      {primaryGuide.keyTakeaways.slice(0, 3).map((pt) => (
                        <li key={pt} style={{ fontSize: '0.88rem' }}>
                          <span className="check-list-dot" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--neom-color-rule-graphite)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}
                >
                  <Link
                    href={`/materials-intelligence/${primaryGuide.slug}`}
                    className="btn btn-primary btn-sm"
                  >
                    Read Technical Guide <ArrowRight size={14} />
                  </Link>
                  <Link href="/products/commercial-plywood" className="text-link">
                    Related product: Commercial Plywood →
                  </Link>
                </div>
              </article>
            )}

            {/* Right Stack: Technical Document Desk + Verified Corporate Structure + Recent Briefs */}
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="arch-card" style={{ backgroundColor: 'var(--neom-color-paper)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <FileText size={16} color="#10372B" />
                  <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                    Specifications, Samples &amp; Governance
                  </span>
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>
                  Request product-specific datasheets and verify corporate details
                </h3>
                <p className="body-muted" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                  Technical datasheets and physical swatch evaluations are issued per specific
                  product grade (`Commercial Plywood`, `Hardwood Panels`, `STARWOOD` tiers and
                  `NEOM Packing Grade Plywood`) so documentation always matches the supplied board.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                  <Link href="/resources" className="text-link">
                    Request Datasheets &amp; Samples →
                  </Link>
                  <Link href="/about#leadership" className="text-link">
                    Leadership &amp; Six Capabilities ({CORE_CAPABILITIES.length}) →
                  </Link>
                </div>
              </div>

              {secondaryPosts.length > 0 && (
                <div className="arch-card">
                  <span className="mono-label" style={{ marginBottom: '0.65rem' }}>
                    Additional Published Guides &amp; Updates
                  </span>
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {secondaryPosts.map((post) => (
                      <div
                        key={post.slug}
                        style={{
                          paddingBottom: '0.75rem',
                          borderBottom: '1px solid var(--neom-color-rule-subtle)'
                        }}
                      >
                        <Link
                          href={`/materials-intelligence/${post.slug}`}
                          style={{ fontWeight: 600, color: 'var(--neom-color-ink)', fontSize: '0.98rem' }}
                        >
                          {post.title}
                        </Link>
                        <div style={{ fontSize: '0.8rem', color: 'var(--neom-color-text-secondary)', marginTop: 2 }}>
                          {post.category} · {post.readingTime}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Newsletter Subscription Band (Preserves CMS Subscriber Workflow) */}
      <NewsletterSection sourcePage="/" />

      {/* =====================================================================
          SECTION 8: CLOSING PROJECT ENQUIRY & DIRECT ALTERNATIVES
          ===================================================================== */}
      <section
        id="closing-enquiry"
        className="section section-forest"
        aria-labelledby="closing-enquiry-heading"
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem'
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <span className="eyebrow">Start a Material or Project Conversation</span>
              <h2
                id="closing-enquiry-heading"
                className="display-lg"
                style={{ color: 'var(--neom-color-white)', marginBottom: '0.75rem' }}
              >
                Discuss your panel specification, quantity schedule or supply requirement.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Share your application, nominal thickness and destination with our commercial desk,
                or check the status of an existing enquiry reference.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 260 }}>
              <Link href="/contact?category=Project+Supply" className="btn btn-light">
                Submit a Project Enquiry
                <ArrowRight size={16} />
              </Link>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="btn btn-outline-light btn-sm"
                  style={{ flex: 1 }}
                >
                  <Phone size={14} />
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={getWhatsAppHref('project')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light btn-sm"
                  style={{ flex: 1 }}
                >
                  <PhoneCall size={14} />
                  WhatsApp
                </a>
              </div>
              <Link
                href="/track-enquiry"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.86rem',
                  color: 'rgba(247, 245, 239, 0.86)',
                  textDecoration: 'underline',
                  textUnderlineOffset: 3
                }}
              >
                <Search size={14} />
                Already submitted an enquiry? Track your reference ID
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
