import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, Compass } from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_CAPABILITIES,
  PRODUCT_CATALOG,
  PRODUCT_DEVELOPMENT_CONSIDERATIONS,
  PRODUCT_PROCESS_STEPS,
  INDUSTRIES_LIST,
  CONTRACT_MANUFACTURING_PILLARS
} from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import EcosystemDiagram from '@/components/EcosystemDiagram';
import NewsletterSection from '@/components/NewsletterSection';
import EditorialHeroVisual from '@/components/EditorialHeroVisual';
import MotionReveal from '@/components/MotionReveal';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'NEOM Panels | Engineered Wood Panels & Panel Solutions',
  description:
    'Engineering the next generation of wood panels. NEOM Panels Pvt. Ltd. brings together material research, product development, panel engineering, manufacturing expertise, STARWOOD plywood, NEOM Packing Grade Plywood and contract manufacturing.',
  path: '/'
});

export default async function HomePage() {
  const allPosts = await getAllPosts();
  const featuredArticles = allPosts.filter((p) => p.featured).slice(0, 4);
  const latestArticles = allPosts.slice(0, 3);

  return (
    <main>
      {/* =====================================================================
          SECTION 1: INDUSTRIAL EDITORIAL SPLIT HERO (WARM WHITE · DEEP FOREST · CHARCOAL)
          ===================================================================== */}
      <section className="split-hero">
        <div className="container split-hero-grid">
          <div>
            <span className="eyebrow">{COMPANY_INFO.heroSubline}</span>
            <h1 className="display-xl" style={{ marginBottom: '1.35rem' }}>
              {COMPANY_INFO.heroHeadline}
            </h1>
            <p className="lead" style={{ marginBottom: '1rem' }}>
              NEOM Panels brings together engineered wood panel expertise, product development,
              manufacturing capabilities and market-oriented solutions across diverse panel
              applications and grades.
            </p>
            <p className="body-muted" style={{ maxWidth: '60ch', marginBottom: '2rem' }}>
              From commercial plywood and hardwood panels to packing grade products and specialized
              engineered panel solutions, our focus is on understanding materials, developing
              products and connecting manufacturing expertise with evolving market requirements.
            </p>
            <div className="btn-group">
              <Link href="/products" className="btn btn-primary">
                Explore Our Panel Solutions
                <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="btn btn-outline">
                Discover NEOM Panels
              </Link>
            </div>
          </div>

          <EditorialHeroVisual
            src="/assets/neom-real/neom-facility-overview.jpg"
            alt="NEOM Panels engineered wood panel manufacturing hall with organized plywood stacks"
            caption="NEOM Panels · Manufacturing Hall & Organized Panel Inventory"
            badge="NEOM PANELS PVT. LTD. · INDIA"
          />
        </div>
      </section>

      {/* =====================================================================
          EARLY PRODUCT ENTRY POINT — DIRECT 1-CLICK ACCESS FROM HOMEPAGE
          ===================================================================== */}
      <section className="early-product-strip" aria-label="Direct Product Range Access">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '1rem'
            }}
          >
            <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
              Direct Product Entry · Explore Panel Categories
            </span>
            <Link
              href="/products#starwood"
              style={{
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--forest-900)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              STARWOOD Tiers (SELECT · SIGNATURE · SUPREME) <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="early-product-grid">
            {PRODUCT_CATALOG.map((item) => (
              <Link key={item.id} href={`/products#${item.id}`} className="early-product-tile">
                <div className="early-product-thumb">
                  <img src={item.image} alt={item.imageAlt} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="mono-label"
                    style={{ fontSize: '0.62rem', color: 'var(--gold-600)', marginBottom: 2 }}
                  >
                    {item.status}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.02rem',
                      fontWeight: 600,
                      color: 'var(--forest-950)',
                      lineHeight: 1.25
                    }}
                  >
                    {item.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: CORPORATE INTRODUCTION
          ===================================================================== */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="grid-split">
            <div>
              <span className="eyebrow">Corporate Introduction</span>
              <h2 className="display-lg" style={{ marginBottom: '1.5rem' }}>
                BEYOND PRODUCTS. BUILT AROUND PANEL EXPERTISE.
              </h2>
              <p className="lead" style={{ marginBottom: '1.25rem' }}>
                NEOM Panels is focused on the evolving engineered wood panel and materials
                industry.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.15rem' }}>
                Our work spans material research, product development, panel engineering,
                manufacturing, contract manufacturing and commercial supply. By understanding
                product construction, market requirements and application needs, we aim to develop
                relevant panel solutions and build reliable relationships across the value chain.
              </p>
              <p className="body-muted" style={{ marginBottom: '2rem' }}>
                We believe the future of the panel industry will be shaped by product knowledge,
                manufacturing capability, quality, responsible material development and the ability
                to respond to changing market needs.
              </p>
              <Link href="/about" className="btn btn-primary">
                About NEOM Panels
                <ArrowRight size={16} />
              </Link>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 11',
                  overflow: 'hidden',
                  border: '1px solid var(--ivory-200)'
                }}
              >
                <img
                  src="/assets/neom-real/neom-production-stacks.jpg"
                  alt="Organized multi-ply engineered wood panel bundles at NEOM Panels"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="grid-3" style={{ gap: '0.85rem' }}>
                <div className="arch-card" style={{ padding: '1.15rem' }}>
                  <Layers size={18} color="#8D6D36" style={{ marginBottom: '0.5rem' }} />
                  <strong style={{ fontSize: '0.88rem', color: 'var(--forest-950)' }}>
                    Material First
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--charcoal-600)', marginTop: 4 }}>
                    Construction &amp; core understanding
                  </span>
                </div>
                <div className="arch-card" style={{ padding: '1.15rem' }}>
                  <ShieldCheck size={18} color="#8D6D36" style={{ marginBottom: '0.5rem' }} />
                  <strong style={{ fontSize: '0.88rem', color: 'var(--forest-950)' }}>
                    Verified Claims
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--charcoal-600)', marginTop: 4 }}>
                    Honest grades &amp; clear status
                  </span>
                </div>
                <div className="arch-card" style={{ padding: '1.15rem' }}>
                  <Compass size={18} color="#8D6D36" style={{ marginBottom: '0.5rem' }} />
                  <strong style={{ fontSize: '0.88rem', color: 'var(--forest-950)' }}>
                    Long-Term Value
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--charcoal-600)', marginTop: 4 }}>
                    Disciplined ecosystem growth
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CORE EXPERTISE
          ===================================================================== */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Core Expertise</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                OUR AREAS OF EXPERTISE
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Six integrated disciplines connecting material intelligence with manufacturing
                coordination and market-ready panel solutions.
              </p>
            </div>
            <Link href="/about#manufacturing" className="btn btn-outline">
              Explore Our Capabilities
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {CORE_CAPABILITIES.map((cap) => (
              <article key={cap.index} className="arch-card">
                <span
                  className="mono-label"
                  style={{ color: 'var(--gold-600)', marginBottom: '0.85rem' }}
                >
                  {cap.index} / CAPABILITY
                </span>
                <h3
                  className="font-serif"
                  style={{ fontSize: '1.45rem', marginBottom: '0.75rem', color: 'var(--forest-950)' }}
                >
                  {cap.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--charcoal-900)',
                    margin: '0 0 0.75rem',
                    fontWeight: 500
                  }}
                >
                  {cap.summary}
                </p>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                  {cap.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: PRODUCTS & PANEL SOLUTIONS
          ===================================================================== */}
      <section className="section section-white section-border-top section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Products &amp; Panel Solutions</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                MATERIALS. CONSTRUCTION. APPLICATION.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                A structured portfolio spanning commercial plywood, hardwood panels, NEOM Packing
                Grade Plywood, our STARWOOD plywood family, and tailored engineered panel
                solutions.
              </p>
            </div>
            <Link href="/products" className="btn btn-primary">
              Explore Panel Solutions
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-2">
            {PRODUCT_CATALOG.map((item) => (
              <article key={item.id} className="media-card">
                <div className="media-card-img">
                  <img src={item.image} alt={item.imageAlt} />
                </div>
                <div className="media-card-body">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                      {item.brand}
                    </span>
                    <span
                      className={`status-badge ${
                        item.status === 'Available' ? 'status-available' : 'status-development'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.55rem', marginBottom: '0.6rem' }}>
                    {item.name}
                  </h3>
                  <p className="body-muted" style={{ margin: '0 0 1.25rem', flex: 1 }}>
                    {item.description}
                  </p>
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                    <Link href={`/products#${item.id}`} className="btn-ghost">
                      View Details
                    </Link>
                    <Link
                      href={`/contact?${item.enquiryParams}`}
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        color: 'var(--charcoal-700)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      Enquire <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* STARWOOD integrated spotlight bar */}
          <div
            style={{
              marginTop: '2.25rem',
              backgroundColor: 'var(--forest-950)',
              color: 'var(--white)',
              padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
              borderRadius: '2px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.75rem',
              borderLeft: '3px solid var(--gold-500)'
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '0.5rem' }}>
                STARWOOD — THE PLYWOOD SPECIALIST
              </span>
              <h3 className="font-serif" style={{ fontSize: '1.8rem', color: 'var(--white)', marginBottom: '0.5rem' }}>
                Crafted in layers. Built for purpose.
              </h3>
              <p style={{ margin: 0, color: 'rgba(250,248,244,0.8)', fontSize: '0.95rem' }}>
                Structured across three distinct tiers — <strong>STARWOOD SELECT</strong>,{' '}
                <strong>STARWOOD SIGNATURE</strong>, and <strong>STARWOOD SUPREME</strong> —
                integrated directly within our Products &amp; Panel Solutions portfolio.
              </p>
            </div>
            <Link href="/products#starwood" className="btn btn-gold">
              Explore STARWOOD Tiers
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: PRODUCT DEVELOPMENT & MANUFACTURING
          ===================================================================== */}
      <section className="section section-ivory">
        <div className="container">
          <div className="grid-split-wide" style={{ marginBottom: '3rem' }}>
            <div>
              <span className="eyebrow">Product Development &amp; Manufacturing</span>
              <h2 className="display-lg" style={{ marginBottom: '1rem' }}>
                FROM MATERIAL UNDERSTANDING TO PRODUCT SOLUTIONS.
              </h2>
              <p className="lead" style={{ marginBottom: '1.75rem' }}>
                Product development at NEOM Panels begins with understanding material
                characteristics, construction requirements, application needs and commercial
                feasibility.
              </p>
              <Link href="/about#manufacturing" className="btn btn-outline">
                Discover Our Approach
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '1rem' }}>
                10 Evaluation Dimensions
              </span>
              <div className="grid-2" style={{ gap: '0.75rem 1.5rem' }}>
                {PRODUCT_DEVELOPMENT_CONSIDERATIONS.map((item, idx) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.7rem',
                      paddingBlock: '0.5rem',
                      borderBottom: '1px solid var(--ivory-200)',
                      fontSize: '0.92rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.7rem' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span style={{ fontWeight: 500, color: 'var(--forest-950)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Stage Process Graphic */}
          <div className="process-flow" aria-label="NEOM Panels Product Development Process">
            {PRODUCT_PROCESS_STEPS.map((st) => (
              <div key={st.step} className="process-step">
                <span className="process-step-num">STAGE {st.step}</span>
                <h3 className="process-step-title">{st.label}</h3>
                <p className="process-step-desc">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: INDUSTRIES SERVED
          ===================================================================== */}
      <section className="section section-white section-border-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Industries Served</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                PANEL SOLUTIONS ACROSS INDUSTRIES.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Matching panel materials, grades and construction to real commercial, residential,
                furniture and industrial packaging environments.
              </p>
            </div>
            <Link href="/industries" className="btn btn-outline">
              Explore Industries
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '1.35rem'
            }}
          >
            {INDUSTRIES_LIST.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries#${ind.id}`}
                className="media-card"
                style={{ textDecoration: 'none' }}
              >
                <div className="media-card-img" style={{ aspectRatio: '16 / 9' }}>
                  <img src={ind.image} alt={ind.imageAlt} />
                </div>
                <div className="media-card-body" style={{ padding: '1.35rem' }}>
                  <span
                    className="mono-label"
                    style={{ color: 'var(--gold-600)', marginBottom: '0.45rem' }}
                  >
                    {ind.index} / SECTOR
                  </span>
                  <h3 className="font-serif" style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>
                    {ind.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                    {ind.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: CONTRACT MANUFACTURING
          ===================================================================== */}
      <section className="section section-forest">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Contract Manufacturing</span>
              <h2 className="display-lg" style={{ marginBottom: '0.85rem' }}>
                MANUFACTURING PARTNERSHIPS BUILT AROUND PRODUCT REQUIREMENTS.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels works towards developing product-specific manufacturing arrangements
                that align panel requirements, construction, specifications, production
                capabilities and commercial objectives.
              </p>
            </div>
            <Link href="/contact?category=Contract+Manufacturing" className="btn btn-gold">
              Discuss a Manufacturing Partnership
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {CONTRACT_MANUFACTURING_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="arch-card-dark">
                <span
                  className="mono-label"
                  style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '0.7rem' }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3
                  className="font-serif"
                  style={{ fontSize: '1.35rem', color: 'var(--white)', marginBottom: '0.6rem' }}
                >
                  {pillar.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: MATERIALS INTELLIGENCE
          ===================================================================== */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Materials Intelligence</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                UNDERSTANDING MATERIALS. ADVANCING PANEL KNOWLEDGE.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Materials Intelligence is NEOM Panels&apos; knowledge and research initiative
                focused on engineered wood, plywood, board materials, panel construction,
                manufacturing technologies, applications and industry developments.
              </p>
            </div>
            <Link href="/materials-intelligence" className="btn btn-primary">
              Explore Materials Intelligence
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-2">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/materials-intelligence/${article.slug}`}
                className="arch-card"
                style={{ justifyContent: 'space-between', gap: '1rem' }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                      {article.category}
                    </span>
                    <span className="mono-label" style={{ color: 'var(--charcoal-400)' }}>
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>
                    {article.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.92rem' }}>
                    {article.summary}
                  </p>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: 'var(--forest-900)',
                    marginTop: '0.5rem'
                  }}
                >
                  Read Research Brief <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: OUR BUSINESS ECOSYSTEM
          ===================================================================== */}
      <section className="section section-white section-border-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Our Business Ecosystem</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                CONNECTING THE PANEL INDUSTRY.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                An interconnected ecosystem uniting manufacturers, trade channels, design
                professionals, furniture makers and project buyers around specification clarity.
              </p>
            </div>
            <Link href="/partnerships" className="btn btn-outline">
              Explore Partnerships
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <EcosystemDiagram />
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: GROWTH VISION
          ===================================================================== */}
      <section className="section section-ivory section-border-top">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Growth Vision</span>
              <h2 className="display-lg" style={{ marginBottom: '1.25rem' }}>
                BUILDING WITH PURPOSE. GROWING WITH DISCIPLINE.
              </h2>
              <p className="lead" style={{ marginBottom: '1.15rem' }}>
                Our growth approach is centred on developing a focused portfolio, strengthening
                manufacturing and supply relationships, understanding market demand and building
                capabilities over time.
              </p>
              <p className="body-muted" style={{ marginBottom: '2rem' }}>
                We aim to expand through disciplined product development, commercial relationships,
                manufacturing partnerships, market understanding and the exploration of
                opportunities across India and international markets.
              </p>
              <Link href="/partnerships#growth-roadmap" className="btn btn-outline">
                View 5-Phase Growth Roadmap
                <ArrowRight size={16} />
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem'
              }}
            >
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', border: '1px solid var(--ivory-200)' }}>
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Hydraulic hot-pressing and engineered wood panel production line"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', border: '1px solid var(--ivory-200)' }}>
                <img
                  src="/assets/gcc-dubai.jpg"
                  alt="International GCC market corridor horizon"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="arch-card" style={{ gridColumn: '1 / -1', padding: '1.35rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.35rem' }}>
                  INDIA ORIGIN · GLOBAL OUTLOOK
                </span>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--charcoal-700)' }}>
                  Building a strong domestic foundation across India first, while systematically
                  evaluating GCC and international corridors subject to product fit, compliance and
                  commercial viability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: KNOWLEDGE CENTRE
          ===================================================================== */}
      <section className="section section-white section-border-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Knowledge Centre</span>
              <h2 className="display-md" style={{ marginBottom: '0.5rem' }}>
                LATEST PUBLISHED INSIGHTS
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Research-backed guides and technical articles for buyers, dealers, architects and
                furniture manufacturers.
              </p>
            </div>
            <Link href="/materials-intelligence#knowledge-centre" className="btn btn-outline">
              Visit Knowledge Centre
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {latestArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/materials-intelligence/${post.slug}`}
                className="media-card"
              >
                <div className="media-card-img">
                  <img src={post.coverImage} alt={post.coverImageAlt || post.title} />
                </div>
                <div className="media-card-body">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.65rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.68rem' }}>
                      {post.category}
                    </span>
                    <span className="mono-label" style={{ color: 'var(--charcoal-400)', fontSize: '0.68rem' }}>
                      {post.readingTime}
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.3rem', marginBottom: '0.6rem' }}>
                    {post.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                    {post.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: NEWSLETTER
          ===================================================================== */}
      <NewsletterSection sourcePage="/" />

      {/* =====================================================================
          SECTION 13: FINAL CTA
          ===================================================================== */}
      <section className="section section-forest-dark">
        <div className="container" style={{ textAlign: 'center', maxWidth: 820 }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Connect with NEOM Panels
          </span>
          <h2 className="display-lg" style={{ color: 'var(--white)', marginBottom: '1.15rem' }}>
            LET&apos;S BUILD THE NEXT OPPORTUNITY.
          </h2>
          <p
            className="lead"
            style={{ marginInline: 'auto', marginBottom: '2.25rem', color: 'rgba(250,248,244,0.82)' }}
          >
            Whether you&apos;re exploring panel solutions, a project requirement, a manufacturing
            partnership or a business opportunity, connect with NEOM Panels.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center' }}>
            <Link href="/contact" className="btn btn-gold">
              Contact NEOM Panels
              <ArrowRight size={16} />
            </Link>
            <Link href="/partnerships" className="btn btn-outline-light">
              Explore Partnerships
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
