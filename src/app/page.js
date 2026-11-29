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
          SECTION 1: PRECISION ARCHITECTURAL BENTO HERO
          ===================================================================== */}
      <section className="bento-hero-section">
        <div className="container">
          <div className="bento-hero-shell">
            <div className="bento-hero-copy">
              <div>
                <span className="eyebrow">{COMPANY_INFO.heroSubline}</span>
                <h1 className="display-xl" style={{ marginBottom: '1.25rem' }}>
                  {COMPANY_INFO.heroHeadline}
                </h1>
                <p className="lead" style={{ marginBottom: '0.95rem' }}>
                  NEOM Panels brings together engineered wood panel expertise, product development,
                  manufacturing capabilities and market-oriented solutions across diverse panel
                  applications and grades.
                </p>
                <p className="body-muted" style={{ marginBottom: '1.85rem' }}>
                  From commercial plywood and hardwood panels to packing grade products and
                  specialized engineered panel solutions, our focus is on understanding materials,
                  developing products and connecting manufacturing expertise with evolving market
                  requirements.
                </p>
                <div className="btn-group">
                  <Link href="/products" className="btn btn-primary">
                    Explore Our Panel Solutions
                    <ArrowRight size={15} />
                  </Link>
                  <Link href="/about" className="btn btn-outline">
                    Discover NEOM Panels
                  </Link>
                </div>
              </div>

              {/* Architectural Metrics Strip */}
              <div className="bento-hero-metrics">
                <div>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', display: 'block', marginBottom: 3 }}>
                    Operating Pillars
                  </span>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--forest-950)' }}>
                    R&amp;D · Engineering · Supply
                  </strong>
                </div>
                <div>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', display: 'block', marginBottom: 3 }}>
                    Active Brands
                  </span>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--forest-950)' }}>
                    STARWOOD &amp; Packing Grade
                  </strong>
                </div>
                <div>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', display: 'block', marginBottom: 3 }}>
                    Market Focus
                  </span>
                  <strong style={{ fontSize: '0.92rem', color: 'var(--forest-950)' }}>
                    India &amp; Global Outlook
                  </strong>
                </div>
              </div>
            </div>

            <EditorialHeroVisual />
          </div>
        </div>
      </section>

      {/* =====================================================================
          DIRECT PRODUCT ENTRY STRIP (1-CLICK ACCESS)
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
              marginBottom: '0.95rem'
            }}
          >
            <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
              Direct Product Entry &middot; Materials, Construction &amp; Application
            </span>
            <Link
              href="/products#starwood"
              style={{
                fontSize: '0.83rem',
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
                    style={{ fontSize: '0.6rem', color: 'var(--gold-600)', marginBottom: 2 }}
                  >
                    {item.status}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1rem',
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
          SECTION 2: CORPORATE INTRODUCTION (STICKY EDITORIAL SPLIT)
          ===================================================================== */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="grid-split">
            <div className="sticky-col">
              <span className="eyebrow">Corporate Introduction</span>
              <h2 className="display-lg" style={{ marginBottom: '1.25rem' }}>
                BEYOND PRODUCTS. BUILT AROUND PANEL EXPERTISE.
              </h2>
              <p className="lead" style={{ marginBottom: '1.1rem' }}>
                NEOM Panels is focused on the evolving engineered wood panel and materials
                industry.
              </p>
              <p className="body-muted" style={{ marginBottom: '1rem' }}>
                Our work spans material research, product development, panel engineering,
                manufacturing, contract manufacturing and commercial supply. By understanding
                product construction, market requirements and application needs, we aim to develop
                relevant panel solutions and build reliable relationships across the value chain.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.75rem' }}>
                We believe the future of the panel industry will be shaped by product knowledge,
                manufacturing capability, quality, responsible material development and the ability
                to respond to changing market needs.
              </p>
              <Link href="/about" className="btn btn-primary">
                About NEOM Panels
                <ArrowRight size={15} />
              </Link>
            </div>

            <div style={{ display: 'grid', gap: '1.15rem' }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 10.5',
                  overflow: 'hidden',
                  borderRadius: 'var(--radius-sm)',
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
                <div className="arch-card" style={{ padding: '1.1rem' }}>
                  <Layers size={17} color="#85652E" style={{ marginBottom: 6 }} />
                  <strong style={{ fontSize: '0.86rem', color: 'var(--forest-950)' }}>
                    Material First
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--charcoal-600)', marginTop: 3 }}>
                    Construction &amp; core clarity
                  </span>
                </div>
                <div className="arch-card" style={{ padding: '1.1rem' }}>
                  <ShieldCheck size={17} color="#85652E" style={{ marginBottom: 6 }} />
                  <strong style={{ fontSize: '0.86rem', color: 'var(--forest-950)' }}>
                    Verified Claims
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--charcoal-600)', marginTop: 3 }}>
                    Honest grades &amp; clear status
                  </span>
                </div>
                <div className="arch-card" style={{ padding: '1.1rem' }}>
                  <Compass size={17} color="#85652E" style={{ marginBottom: 6 }} />
                  <strong style={{ fontSize: '0.86rem', color: 'var(--forest-950)' }}>
                    Long-Term Value
                  </strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--charcoal-600)', marginTop: 3 }}>
                    Disciplined ecosystem growth
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CORE EXPERTISE (STICKY LEFT + 6 ARCHITECTURAL CARDS)
          ===================================================================== */}
      <section className="section section-ivory">
        <div className="container">
          <div className="grid-split-wide">
            <div className="sticky-col">
              <span className="eyebrow">Core Expertise</span>
              <h2 className="display-lg" style={{ marginBottom: '0.9rem' }}>
                OUR AREAS OF EXPERTISE
              </h2>
              <p className="lead" style={{ marginBottom: '1.65rem' }}>
                Six integrated disciplines connecting material intelligence with manufacturing
                coordination and market-ready panel solutions.
              </p>
              <Link href="/about#manufacturing" className="btn btn-outline">
                Explore Our Capabilities
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="grid-2" style={{ gap: '1.15rem' }}>
              {CORE_CAPABILITIES.map((cap) => (
                <article key={cap.index} className="arch-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '0.7rem',
                      marginBottom: '0.8rem',
                      borderBottom: '1px solid var(--ivory-200)'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                      {cap.index} / DISCIPLINE
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '0.55rem' }}>
                    {cap.title}
                  </h3>
                  <p style={{ fontSize: '0.91rem', fontWeight: 500, color: 'var(--charcoal-900)', margin: '0 0 0.55rem' }}>
                    {cap.summary}
                  </p>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.85rem' }}>
                    {cap.detail}
                  </p>
                </article>
              ))}
            </div>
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
              <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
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
              <ArrowRight size={15} />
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
                      marginBottom: '0.65rem'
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
                  <h3 className="font-serif" style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>
                    {item.name}
                  </h3>
                  <p className="body-muted" style={{ margin: '0 0 1.25rem', flex: 1 }}>
                    {item.description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '0.9rem',
                      borderTop: '1px solid var(--ivory-200)'
                    }}
                  >
                    <Link href={`/products#${item.id}`} className="btn-ghost">
                      Specifications &amp; Samples
                    </Link>
                    <Link
                      href={`/contact?${item.enquiryParams}`}
                      className="btn btn-outline btn-sm"
                    >
                      Enquire <ArrowUpRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* STARWOOD Monograph Spotlight */}
          <div
            style={{
              marginTop: '2rem',
              backgroundColor: 'var(--forest-950)',
              color: 'var(--white)',
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              borderLeft: '4px solid var(--gold-500)'
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: 6 }}>
                STARWOOD — THE PLYWOOD SPECIALIST
              </span>
              <h3 className="font-serif" style={{ fontSize: '1.65rem', color: 'var(--white)', marginBottom: 6 }}>
                Crafted in layers. Built for purpose.
              </h3>
              <p style={{ margin: 0, color: 'rgba(249,248,245,0.8)', fontSize: '0.92rem' }}>
                Structured across three distinct tiers — <strong>STARWOOD SELECT</strong>,{' '}
                <strong>STARWOOD SIGNATURE</strong>, and <strong>STARWOOD SUPREME</strong> —
                integrated directly within our Products &amp; Panel Solutions portfolio.
              </p>
            </div>
            <Link href="/products#starwood" className="btn btn-gold">
              Explore STARWOOD Tiers
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: PRODUCT DEVELOPMENT & MANUFACTURING
          ===================================================================== */}
      <section className="section section-ivory">
        <div className="container">
          <div className="grid-split-wide" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="eyebrow">Product Development &amp; Manufacturing</span>
              <h2 className="display-lg" style={{ marginBottom: '0.9rem' }}>
                FROM MATERIAL UNDERSTANDING TO PRODUCT SOLUTIONS.
              </h2>
              <p className="lead" style={{ marginBottom: '1.6rem' }}>
                Product development at NEOM Panels begins with understanding material
                characteristics, construction requirements, application needs and commercial
                feasibility.
              </p>
              <Link href="/about#manufacturing" className="btn btn-outline">
                Discover Our Approach
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.9rem' }}>
                10 Engineering &amp; Commercial Evaluation Dimensions
              </span>
              <div className="grid-2" style={{ gap: '0.6rem 1.4rem' }}>
                {PRODUCT_DEVELOPMENT_CONSIDERATIONS.map((item, idx) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      paddingBlock: '0.45rem',
                      borderBottom: '1px solid var(--ivory-200)',
                      fontSize: '0.89rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.68rem' }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span style={{ fontWeight: 500, color: 'var(--forest-950)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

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
              <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                PANEL SOLUTIONS ACROSS INDUSTRIES.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                Matching panel materials, grades and construction to real commercial, residential,
                furniture and industrial packaging environments.
              </p>
            </div>
            <Link href="/industries" className="btn btn-outline">
              Explore Industries
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {INDUSTRIES_LIST.map((ind) => (
              <Link
                key={ind.id}
                href={`/industries#${ind.id}`}
                className="media-card"
              >
                <div className="media-card-img" style={{ aspectRatio: '16 / 9.5' }}>
                  <img src={ind.image} alt={ind.imageAlt} />
                </div>
                <div className="media-card-body" style={{ padding: '1.3rem' }}>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: 5 }}>
                    {ind.index} / SECTOR
                  </span>
                  <h3 className="font-serif" style={{ fontSize: '1.25rem', marginBottom: 6 }}>
                    {ind.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.86rem' }}>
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
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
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
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {CONTRACT_MANUFACTURING_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="arch-card-dark">
                <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: 8 }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif" style={{ fontSize: '1.28rem', color: 'var(--white)', marginBottom: 6 }}>
                  {pillar.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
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
              <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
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
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-2">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/materials-intelligence/${article.slug}`}
                className="arch-card"
                style={{ justifyContent: 'space-between', gap: '0.85rem' }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.7rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                      {article.category}
                    </span>
                    <span className="mono-label" style={{ color: 'var(--charcoal-400)' }}>
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
                    {article.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                    {article.summary}
                  </p>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--forest-900)',
                    marginTop: '0.4rem'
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
              <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                CONNECTING THE PANEL INDUSTRY.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                An interconnected ecosystem uniting manufacturers, trade channels, design
                professionals, furniture makers and project buyers around specification clarity.
              </p>
            </div>
            <Link href="/partnerships" className="btn btn-outline">
              Explore Partnerships
              <ArrowUpRight size={15} />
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
              <h2 className="display-lg" style={{ marginBottom: '1.1rem' }}>
                BUILDING WITH PURPOSE. GROWING WITH DISCIPLINE.
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                Our growth approach is centred on developing a focused portfolio, strengthening
                manufacturing and supply relationships, understanding market demand and building
                capabilities over time.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.75rem' }}>
                We aim to expand through disciplined product development, commercial relationships,
                manufacturing partnerships, market understanding and the exploration of
                opportunities across India and international markets.
              </p>
              <Link href="/partnerships#growth-roadmap" className="btn btn-outline">
                View 5-Phase Growth Roadmap
                <ArrowRight size={15} />
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.9rem' }}>
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 'var(--radius-xs)', border: '1px solid var(--ivory-200)' }}>
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Hydraulic hot-pressing and engineered wood panel production line"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: 'var(--radius-xs)', border: '1px solid var(--ivory-200)' }}>
                <img
                  src="/assets/gcc-dubai.jpg"
                  alt="International GCC market corridor horizon"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="arch-card" style={{ gridColumn: '1 / -1', padding: '1.25rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: 4 }}>
                  INDIA ORIGIN · GLOBAL OUTLOOK
                </span>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--charcoal-700)' }}>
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
          SECTION 11: KNOWLEDGE CENTRE & BLOG
          ===================================================================== */}
      <section className="section section-white section-border-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Blog &amp; Knowledge Centre</span>
              <h2 className="display-md" style={{ marginBottom: '0.45rem' }}>
                LATEST PUBLISHED INSIGHTS
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Research-backed guides, company news and technical articles managed via the NEOM
                Panels CMS.
              </p>
            </div>
            <div className="btn-group">
              <Link href="/blog" className="btn btn-outline btn-sm">
                View All Blog Posts
              </Link>
              <Link href="/materials-intelligence#knowledge-centre" className="btn btn-primary btn-sm">
                Visit Knowledge Centre
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="grid-3">
            {latestArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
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
                      marginBottom: '0.55rem'
                    }}
                  >
                    <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.66rem' }}>
                      {post.category}
                    </span>
                    <span className="mono-label" style={{ color: 'var(--charcoal-400)', fontSize: '0.66rem' }}>
                      {post.readingTime}
                    </span>
                  </div>
                  <h3 className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '0.55rem' }}>
                    {post.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.85rem' }}>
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
        <div className="container" style={{ textAlign: 'center', maxWidth: 800 }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Connect with NEOM Panels
          </span>
          <h2 className="display-lg" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            LET&apos;S BUILD THE NEXT OPPORTUNITY.
          </h2>
          <p
            className="lead"
            style={{ marginInline: 'auto', marginBottom: '2rem', color: 'rgba(249,248,245,0.82)' }}
          >
            Whether you&apos;re exploring panel solutions, a project requirement, a manufacturing
            partnership or a business opportunity, connect with NEOM Panels.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center' }}>
            <Link href="/contact" className="btn btn-gold">
              Contact NEOM Panels
              <ArrowRight size={15} />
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
