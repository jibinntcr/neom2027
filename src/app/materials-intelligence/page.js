import Link from 'next/link';
import { ArrowRight, FileText, Eye, Ruler, Droplets, Layers } from 'lucide-react';
import { RESEARCH_CATEGORIES } from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata, getBreadcrumbJsonLd, SITE_URL } from '@/lib/seo';
import NewsletterSection from '@/components/NewsletterSection';
import {
  UseCaseVisualMatcher,
  VisualGuideLibrary,
  LaymanFaqAccordion
} from '@/components/MaterialsIntelligenceClient';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Materials Intelligence | Plywood Buying Guide, Grades & Engineered Wood Explained | NEOM Panels',
  description:
    'Learn how plywood is engineered in plain English. Visual guide to commercial plywood vs hardwood panels, MR vs BWR vs BWP moisture grades, calibrated thickness, packing grade plywood and 60-second quality checks by NEOM Panels India.',
  path: '/materials-intelligence',
  ogImage: '/assets/neom-edu/mi-plywood-anatomy.jpg',
  ogImageAlt: 'Stepped cross-section of multi-ply engineered wood showing face veneer and cross-laminated inner core layers',
  keywords: [
    'plywood buying guide India',
    'commercial plywood vs hardwood plywood',
    'MR vs BWR vs BWP plywood difference',
    'how to check plywood quality',
    'calibrated plywood meaning',
    'plywood thickness guide mm',
    'packing grade plywood uses',
    'best plywood for wardrobe and modular kitchen',
    'engineered wood panel education',
    'NEOM Panels Materials Intelligence'
  ]
});

const ANATOMY_STEPS = [
  {
    num: '01',
    title: 'Face & Back Veneers',
    desc: 'The smooth outer wood skins you see and touch. Proper sanding creates a clean surface so decorative laminates, veneers or polish adhere evenly without ripples.'
  },
  {
    num: '02',
    title: '90° Cross-Laminated Core Plies',
    desc: 'Every inner wood layer is rotated 90 degrees to the layer beside it. This alternating grain cancels out natural wood movement—keeping panels flat and rigid.'
  },
  {
    num: '03',
    title: 'Resin Bonding & Hydraulic Hot-Pressing',
    desc: 'Adhesive resin is cured between plies under controlled heat and hydraulic platen pressure, determining moisture resistance (MR, BWR or BWP) and internal bond strength.'
  },
  {
    num: '04',
    title: 'Thickness Calibration',
    desc: 'Precision sanding ensures the entire 8×4 ft sheet holds uniform nominal thickness from corner to centre—vital for modular CNC cutting and seamless edge-banding.'
  }
];

const QUALITY_CHECKS = [
  {
    icon: Eye,
    step: 'Check 01',
    title: 'Look closely at the cut edge',
    detail:
      'Run your eyes along all four edges of the sheet. Quality plywood shows neat, continuous horizontal layers with minimal hollow gaps or overlapping core strips.'
  },
  {
    icon: Ruler,
    step: 'Check 02',
    title: 'Verify uniform thickness & flatness',
    detail:
      'Check thickness at both the corner and the middle of the board. Uneven sheets create visible seams in modular wardrobes and cause laminates to lift over time.'
  },
  {
    icon: Droplets,
    step: 'Check 03',
    title: 'Match the grade to room moisture',
    detail:
      'Use Commercial (MR) grade for dry bedroom and living-room furniture, and upgrade to denser hardwood or higher water-resistant grades (BWR / BWP) near kitchen sinks and damp zones.'
  },
  {
    icon: Layers,
    step: 'Check 04',
    title: 'Feel the face smoothness & sheet weight',
    detail:
      'A well-pressed hardwood or commercial board feels solid for its nominal thickness and has a smooth, splinter-free face veneer ready for finishing.'
  }
];

const LAYMAN_FAQS = [
  {
    question: 'What is the simple difference between Commercial Plywood and Hardwood Panels?',
    answer:
      'In India, "Commercial Plywood" generally refers to MR (Moisture Resistant) grade plywood designed for dry indoor furniture such as wardrobes, beds, TV units and study tables. "Hardwood Panels" use denser hardwood core veneers throughout the sheet, giving higher structural strength, heavier feel and better screw-holding capacity for demanding joinery and high-use cabinetry.'
  },
  {
    question: 'How do MR, BWR and BWP plywood grades differ in everyday home use?',
    answer:
      'MR (Moisture Resistant) handles normal indoor humidity in bedrooms and living rooms, but is not meant for direct water contact. BWR (Boiling Water Resistant) uses stronger phenolic resin suitable for semi-humid areas and kitchen wall units. BWP (Boiling Water Proof / Marine-class bonding) offers the highest water resistance for under-sink kitchen base cabinets and wet vanity zones.'
  },
  {
    question: 'What does "calibrated plywood" mean, and why do modular furniture makers prefer it?',
    answer:
      'Calibrated plywood is passed through precision wide-belt sanders so the sheet maintains uniform thickness across its entire surface. Because CNC machines and edge-banders require exact tolerances, calibrated panels produce cleaner joints, smoother laminate finishes and faster workshop assembly.'
  },
  {
    question: 'Can Packing Grade Plywood be used for home furniture or wardrobes?',
    answer:
      'No. NEOM Packing Grade Plywood is purpose-engineered for industrial wooden crates, shipping boxes, pallets and transit skids where impact protection and nail-holding economy matter most. For home or office furniture, always select Commercial Plywood, Hardwood Panels or STARWOOD interior tiers.'
  },
  {
    question: 'Which plywood thickness (in mm) is commonly used for wardrobes, drawers and backs?',
    answer:
      'For most Indian furniture and modular cabinetry, 18 mm or 19 mm panels are used for outer carcasses, shelves and shutters; 12 mm is commonly used for drawer boxes and lighter partitions; and 6 mm to 8 mm sheets are used for wardrobe back panels and drawer bottoms.'
  },
  {
    question: 'How can a first-time buyer quickly inspect plywood quality before buying?',
    answer:
      'Inspect the exposed edge for tight, gap-free veneer layers, check that the sheet lies flat without bowing, feel the top face for smooth uniform sanding, and confirm that the chosen grade matches the moisture level of the room where it will be installed.'
  }
];

function mapPostToProductLink(post) {
  const hay = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  if (hay.includes('packing') || hay.includes('crate') || hay.includes('packaging')) {
    return { label: 'Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' };
  }
  if (hay.includes('hardwood') || hay.includes('interior')) {
    return { label: 'Hardwood Panels', href: '/products/hardwood-panels' };
  }
  if (hay.includes('starwood')) {
    return { label: 'STARWOOD Tiers', href: '/products#starwood' };
  }
  return { label: 'Commercial Plywood', href: '/products/commercial-plywood' };
}

export default async function MaterialsIntelligencePage() {
  const rawPosts = await getAllPosts({ includeDrafts: false });
  const posts = rawPosts.map((post) => ({
    ...post,
    relatedProduct: mapPostToProductLink(post)
  }));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/materials-intelligence#webpage`,
        url: `${SITE_URL}/materials-intelligence`,
        name: 'Materials Intelligence — Plywood Buying Guide & Engineered Wood Explained',
        description:
          'Visual educational hub by NEOM Panels explaining plywood layer anatomy, commercial vs hardwood grades, MR vs BWR vs BWP moisture selection, quality inspection and engineered wood panels.',
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/neom-edu/mi-plywood-anatomy.jpg`
        }
      },
      getBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Materials Intelligence', path: '/materials-intelligence' }
      ]),
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/materials-intelligence#faq`,
        mainEntity: LAYMAN_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      }
    ]
  };

  return (
    <main>
      {/* Structured SEO Data (CollectionPage + BreadcrumbList + FAQPage) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* =====================================================================
          01. OBSIDIAN ARCHITECTURAL EDUCATIONAL HERO
          ===================================================================== */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>
              Materials Intelligence
            </span>
          </nav>

          <div className="grid-split" style={{ alignItems: 'center', gap: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <div>
              <span className="eyebrow">Materials Intelligence · Visual Wood Panel Guide</span>
              <h1 className="display-xl" style={{ marginBottom: '0.9rem' }}>
                Engineered wood panels, explained <em>clearly.</em>
              </h1>
              <p className="lead" style={{ marginBottom: '1.5rem' }}>
                Whether you are furnishing a home, specifying a commercial project or sourcing
                industrial packing plywood, this visual guide breaks down plywood anatomy, grades
                and quality checks in plain language.
              </p>

              <nav className="btn-group" aria-label="Jump to educational sections">
                <a href="#plywood-anatomy" className="btn btn-light btn-sm">
                  Plywood 101 <ArrowRight size={14} />
                </a>
                <a href="#panel-matcher" className="btn btn-outline-light btn-sm">
                  Choose by Room
                </a>
                <a href="#quality-check" className="btn btn-outline-light btn-sm">
                  60-Sec Quality Check
                </a>
                <a href="#knowledge-library" className="btn btn-outline-light btn-sm">
                  All Guides
                </a>
              </nav>
            </div>

            <figure className="mi-hero-visual">
              <img
                src="/assets/neom-edu/mi-plywood-anatomy.jpg"
                alt="Stepped cross-section of multi-ply plywood showing smooth top face veneer and alternating 90-degree cross-laminated wood core layers"
                width={1376}
                height={768}
                fetchPriority="high"
              />
              <figcaption>
                Inside a calibrated multi-ply board — alternating 90° wood layers lock in strength
                and flatness.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. PLYWOOD 101: VISUAL ANATOMY FOR LAYMEN (WARM LINEN)
          ===================================================================== */}
      <section id="plywood-anatomy" className="section section-linen section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">01 · Plywood 101</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Why engineered plywood stays flatter than <em>ordinary solid wood.</em>
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Natural timber expands and bends with humidity. Engineered plywood solves this by
                bonding thin wood veneers at perpendicular 90° angles under heat and pressure.
              </p>
            </div>
          </div>

          <div className="mi-anatomy-grid">
            {ANATOMY_STEPS.map((step) => (
              <article key={step.num} className="mi-anatomy-card">
                <span className="mi-anatomy-card__num">{step.num}</span>
                <h3 className="mi-anatomy-card__title">{step.title}</h3>
                <p className="mi-anatomy-card__desc">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. INTERACTIVE "WHICH PANEL DO I NEED?" VISUAL FINDER (WARM STONE)
          ===================================================================== */}
      <section id="panel-matcher" className="section section-stone section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">02 · Room &amp; Application Matcher</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Which plywood grade fits <em>your project?</em>
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Select a real-world use case below to compare Commercial Plywood, Hardwood Panels,
                STARWOOD tiers and Packing Grade Plywood—without decoding confusing shop jargon.
              </p>
            </div>
          </div>

          <UseCaseVisualMatcher />
        </div>
      </section>

      {/* =====================================================================
          04. HOW TO CHECK PLYWOOD QUALITY IN 60 SECONDS (WARM LINEN)
          ===================================================================== */}
      <section id="quality-check" className="section section-linen section-border-bottom">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <div>
              <span className="eyebrow">03 · Buyer&apos;s Field Checklist</span>
              <h2 className="display-lg" style={{ marginBottom: '0.65rem' }}>
                How to check plywood quality in <em>60 seconds.</em>
              </h2>
              <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                You don&apos;t need a laboratory to spot a well-engineered sheet. Use these four
                practical visual checks at any showroom, carpenter workshop or project site.
              </p>

              <figure className="philosophy-plate">
                <img
                  src="/assets/neom-edu/mi-edge-inspection.jpg"
                  alt="Architect hands using a brass Vernier calliper to inspect the uniform multi-ply edge of a high-grade plywood board"
                  width={1376}
                  height={768}
                  loading="lazy"
                />
                <figcaption>
                  Inspecting the exposed edge reveals core density, veneer alignment and true
                  calibrated thickness immediately.
                </figcaption>
              </figure>
            </div>

            <div className="mi-checks-grid">
              {QUALITY_CHECKS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.step} className="mi-check-card">
                    <div className="mi-check-card__head">
                      <span className="mi-check-card__icon">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mi-check-card__title">{item.title}</h3>
                    <p className="mi-check-card__desc">{item.detail}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. VISUAL EDITORIAL GUIDE LIBRARY (REPLACES DRY TABLE)
          ===================================================================== */}
      <section id="knowledge-library" className="section section-stone section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">04 · Knowledge Library</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                In-depth panel guides &amp; <em>technical briefs.</em>
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Explore visual guides connecting plywood fundamentals with the right NEOM panel
                specification—or browse company updates on our{' '}
                <Link href="/blog" className="text-link">
                  Editorial Blog
                </Link>
                .
              </p>
            </div>
            <Link href="/resources" className="btn btn-outline btn-sm">
              <FileText size={14} />
              Request Datasheets
            </Link>
          </div>

          <VisualGuideLibrary posts={posts} />
        </div>
      </section>

      {/* =====================================================================
          06. SIX DOMAINS OF PANEL RESEARCH (OBSIDIAN FOREST)
          ===================================================================== */}
      <section className="section section-obsidian">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow eyebrow-light">05 · NEOM Research Framework</span>
              <h2 className="display-lg" style={{ color: 'var(--neom-linen)', marginBottom: '0.5rem' }}>
                Six domains of <em>panel research.</em>
              </h2>
              <p style={{ color: 'rgba(243, 239, 230, 0.72)', margin: 0, maxWidth: '60ch' }}>
                Behind every NEOM Panels grade is ongoing study across timber composition, resin
                chemistry, pressing discipline and real-world interior performance.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {RESEARCH_CATEGORIES.map((cat) => (
              <article key={cat.index} className="arch-card-dark">
                <span className="mono-label" style={{ color: 'var(--neom-brass-light)', display: 'block', marginBottom: '0.45rem' }}>
                  {cat.index} · Research Domain
                </span>
                <h3 style={{ fontSize: '1.18rem', color: 'var(--neom-linen)', marginBottom: '0.45rem' }}>
                  {cat.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(243, 239, 230, 0.72)', lineHeight: 1.6 }}>
                  {cat.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. LAYMAN & BUYER FAQ ACCORDION (SEO RICH RESULTS)
          ===================================================================== */}
      <section id="faq" className="section section-linen section-border-bottom">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'start', gap: 'clamp(2rem, 4vw, 3.5rem)' }}>
            <div>
              <span className="eyebrow">06 · Common Questions</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                Plywood &amp; panel questions, answered in <em>plain English.</em>
              </h2>
              <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                Clear answers to the most searched questions from homeowners, architects,
                furniture makers and industrial buyers across India.
              </p>
              <Link href="/contact?category=Product+Enquiry" className="btn btn-primary btn-sm">
                Ask Our Technical Desk
                <ArrowRight size={14} />
              </Link>
            </div>

            <LaymanFaqAccordion faqs={LAYMAN_FAQS} />
          </div>
        </div>
      </section>

      <NewsletterSection sourcePage="/materials-intelligence" />
    </main>
  );
}
