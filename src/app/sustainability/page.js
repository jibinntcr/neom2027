import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import BiosphereProcessAccordion from '@/components/BiosphereProcessAccordion';
import SustainabilityImpactExplorer from '@/components/SustainabilityImpactExplorer';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Sustainability & Responsible Craft | NEOM Panels',
  description:
    'Explore NEOM Panels’ responsible timber stewardship, 5-stage calibrated manufacturing process, agro-forestry veneer yield, circular trim handling and UN SDG 12, 9 & 15 topic alignment.',
  path: '/sustainability'
});

const ESG_MATRIX_CELLS = [
  {
    code: 'UN SDG 12 · PRIMARY',
    metric: 'SDG 12',
    title: 'Responsible Consumption & Yield',
    desc: 'Cross-laminated multi-ply engineering extends furniture service life and reduces premature sheet replacement.',
    href: 'https://sdgs.un.org/goals/goal12'
  },
  {
    code: 'UN SDG 9 · SUPPORTING',
    metric: 'SDG 9',
    title: 'Calibrated Industrial Innovation',
    desc: 'Multi-daylight hydraulic pressing and process verification across own and vetted partner facilities in India.',
    href: 'https://sdgs.un.org/goals/goal9'
  },
  {
    code: 'UN SDG 15 · SUPPORTING',
    metric: 'SDG 15',
    title: 'Agro-Forestry Timber Stewardship',
    desc: 'Focused utilization of plantation and agro-forestry veneers engineered into high-strength structural cores.',
    href: 'https://sdgs.un.org/goals/goal15'
  },
  {
    code: 'CALIBRATION',
    metric: 'SANDED',
    title: 'Precision Thickness Discipline',
    desc: 'Wide-belt sanding reduces on-site planing waste and improves CNC sheet nesting efficiency.'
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

const RESPONSIBILITY_ROADMAP = [
  {
    num: '01',
    title: 'Material Choices',
    principle:
      'Match wood veneers, core inputs and engineered boards honestly to their intended interior, structural or transit service conditions.',
    nextStep:
      'Strengthening supplier origin documentation and buyer grade-matching guides to prevent premature panel failure.'
  },
  {
    num: '02',
    title: 'Resource Efficiency',
    principle:
      'Treat raw timber veneers, resin systems, thermal energy and protective strapping thoughtfully across pressing and dispatch.',
    nextStep:
      'Expanding structured batch tracking around sheet yield, off-cut recovery and platen thermal efficiency.'
  },
  {
    num: '03',
    title: 'People & Shop-Floor Safety',
    principle:
      'Maintain safe, respectful and accountable working standards across factory teams, partner lines, dealers and customers.',
    nextStep:
      'Continuous shop-floor handling training, protective stacking routines and responsive technical support.'
  },
  {
    num: '04',
    title: 'Verifiable Information',
    principle:
      'State plainly what each panel grade is suited for and whether a batch is produced in-house or through vetted partner lines.',
    nextStep:
      'Publishing product-scoped datasheets and test records without exaggerated or blanket environmental claims.'
  }
];

export default function SustainabilityPage() {
  return (
    <main>
      {/* =====================================================================
          01. DEEP BIOSPHERE SUSTAINABILITY & CRAFT HERO
          ===================================================================== */}
      <section className="aq-about-hero" aria-labelledby="sust-hero-heading">
        <div className="aq-about-hero__bg" aria-hidden="true">
          <div className="aq-hero-reticle aq-hero-reticle--tl">
            <span className="aq-reticle-mark">+</span>
            <span className="aq-reticle-text">YIELD · ROTARY VENEER EFFICIENCY</span>
          </div>
          <div className="aq-hero-reticle aq-hero-reticle--tr">
            <span className="aq-reticle-mark">+</span>
            <span className="aq-reticle-text">FRAMEWORK · SDG 12 · 9 · 15</span>
          </div>
        </div>

        <div className="container aq-about-hero__container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-mint)', fontWeight: 600 }}>Sustainability &amp; Craft</span>
          </nav>

          <div className="aq-about-hero__grid">
            <div className="aq-about-hero__copy">
              <span className="hero3d__eyebrow">
                <span className="aq-live-dot" aria-hidden="true" />
                <span>BIOSPHERE STEWARDSHIP · RESPONSIBLE MANUFACTURING</span>
              </span>

              <h1 id="sust-hero-heading" className="aq-hero-disp">
                <span className="aq-hero-disp__white">Maximising Timber Yield.</span>
                <span className="aq-hero-disp__mint">Engineering Longevity.</span>
              </h1>

              <p className="aq-about-hero__lead">
                In engineered wood, real sustainability is measured by how responsibly every log is
                converted into veneer, how accurately each board is pressed and calibrated, and how
                many decades the finished joinery stays in service.
              </p>

              <div className="btn-group">
                <a href="#impact-explorer" className="btn btn-mint btn-sm">
                  <span>Interactive Impact Explorer</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a href="#process" className="btn btn-outline-light btn-sm">
                  5-Stage Craft Process
                </a>
                <a href="#esg-matrix" className="btn btn-outline-light btn-sm">
                  UN SDG &amp; ESG Matrix
                </a>
              </div>
            </div>

            <figure className="aq-about-hero__plate">
              <div className="aq-about-hero__plate-media">
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Multi-daylight hydraulic hot press curing cross-laminated NEOM wood panels"
                  width={1200}
                  height={800}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="aq-about-hero__plate-badge">
                  <span className="aq-live-dot" aria-hidden="true" />
                  <span>STAGE 03 · CONTROLLED THERMAL CURE</span>
                </span>
              </div>
              <figcaption className="aq-about-hero__plate-bar">
                <div>
                  <span className="aq-about-hero__plate-kicker">MATERIAL STEWARDSHIP IN PRACTICE</span>
                  <span className="aq-about-hero__plate-title">
                    Agro-Forestry Veneers · Zero-Gap Core · Trim Segregation
                  </span>
                </div>
                <Link href="/products" className="aq-line-btn aq-line-btn--light">
                  <span>Panels</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
          </div>

          <div className="aq-hero-ruler" aria-hidden="true">
            <div className="aq-hero-ruler__ticks" />
            <div className="aq-hero-ruler__meta">
              <span>FIG. 00 — SUSTAINABILITY &amp; PROCESS MONOGRAPH</span>
              <span>CONDITIONED VENEERS · PRECISION CALIBRATION</span>
              <span>SDG 12 · SDG 9 · SDG 15</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. INTERACTIVE SUSTAINABILITY & YIELD EXPLORER (BOTANICAL FIELD-SHEET)
          ===================================================================== */}
      <section
        id="impact-explorer"
        className="section band-topopaper"
        aria-labelledby="explorer-heading"
      >
        <span className="aq-corner-plus aq-corner-plus--tl" aria-hidden="true">+</span>
        <span className="aq-corner-plus aq-corner-plus--tr" aria-hidden="true">+</span>

        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 01 — INTERACTIVE MATERIAL STEWARDSHIP EXPLORER</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">04 PILLARS</span>
          </div>

          <div className="section-header">
            <div className="section-header-copy">
              <h2 id="explorer-heading" className="aq-poppins-h2" style={{ marginBottom: '0.55rem' }}>
                Four measurable ways panel engineering reduces waste.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Select a stewardship pillar below to inspect how veneer conditioning, cross-ply
                geometry and calibration improve sustainability across factories and job sites.
              </p>
            </div>
          </div>

          <SustainabilityImpactExplorer />
        </div>
      </section>

      {/* =====================================================================
          03. 5-STAGE EXPANDING PHOTOGRAPHIC MANUFACTURING ACCORDION
          ===================================================================== */}
      <section id="process" className="section band-biosphere" aria-labelledby="process-heading">
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 02 — 5-STAGE RESPONSIBLE MANUFACTURING</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">STAGES 01–05</span>
          </div>

          <div className="grid-split" style={{ marginBottom: '2.35rem', alignItems: 'end' }}>
            <div>
              <h2 id="process-heading" className="aq-disp-h2" style={{ marginBottom: 0 }}>
                <span className="aq-disp-h2__white">FROM RESPONSIBLE VENEER</span>
                <span className="aq-disp-h2__mint">TO CALIBRATED DISPATCH.</span>
              </h2>
            </div>
            <div>
              <p className="aq-light-muted" style={{ margin: 0 }}>
                Hover or tap any stage below to inspect the five verifiable checkpoints governing
                moisture equilibrium, cross-ply bonding, hydraulic hot-pressing and protected supply.
              </p>
            </div>
          </div>

          <BiosphereProcessAccordion />
        </div>
      </section>

      {/* =====================================================================
          04. ESG & UN SDG 6-CELL SCIENTIFIC ALIGNMENT MATRIX
          ===================================================================== */}
      <section
        id="esg-matrix"
        className="section band-biosphere-alt"
        aria-labelledby="esg-matrix-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 03 — UN SDG TOPIC CONTEXT &amp; ESG DISCIPLINE</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">SDG 12 · 9 · 15</span>
          </div>

          <div className="aq-esg-layout">
            <div className="aq-esg-copy">
              <h2 id="esg-matrix-heading" className="aq-poppins-h2 aq-poppins-h2--light">
                Built to support <span className="aq-mint-span">sustainable architecture</span> &amp; honest specification.
              </h2>
              <p className="aq-light-muted" style={{ marginBottom: '1.5rem' }}>
                Three United Nations Sustainable Development Goal topics inform our long-term
                planning around material efficiency, industrial quality discipline and responsible
                wood-fibre sourcing.
              </p>

              <div className="aq-esg-pillars">
                <div className="aq-esg-pillar">
                  <span className="aq-esg-pillar__num">01</span>
                  <div>
                    <h3 className="aq-esg-pillar__title">Fit-for-Purpose Grade Honesty</h3>
                    <p className="aq-esg-pillar__desc">
                      Helping architects, OEMs and homeowners specify the right board first time so
                      interiors never fail early from moisture or load mismatch.
                    </p>
                  </div>
                </div>

                <div className="aq-esg-pillar">
                  <span className="aq-esg-pillar__num">02</span>
                  <div>
                    <h3 className="aq-esg-pillar__title">Transparent Scope Note</h3>
                    <p className="aq-esg-pillar__desc">
                      SDG references represent topic benchmarks guiding NEOM Panels&apos; operational
                      direction—never blanket certification claims. Product test records apply
                      strictly to the specific batch and product named.
                    </p>
                  </div>
                </div>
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
          05. 4-PILLAR RESPONSIBILITY PRINCIPLES & NEXT STEPS (BOTANICAL PAPER)
          ===================================================================== */}
      <section className="section band-topopaper band-topopaper--light" aria-labelledby="roadmap-heading">
        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 04 — RESPONSIBILITY PRINCIPLES &amp; INTENDED DIRECTION</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">GOVERNANCE</span>
          </div>

          <div className="section-header">
            <div className="section-header-copy">
              <h2 id="roadmap-heading" className="aq-poppins-h2" style={{ marginBottom: '0.5rem' }}>
                Practical principles and next steps.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Responsibility at NEOM Panels is stated transparently—pairing our current operating
                principles with the structured next steps we are actively building.
              </p>
            </div>
          </div>

          <div className="grid-2">
            {RESPONSIBILITY_ROADMAP.map((item) => (
              <article key={item.num} className="arch-card aq-paper-card aq-resp-card">
                <div className="aq-gov-card__top">
                  <span className="aq-gov-card__num">{item.num}</span>
                  <span className="aq-gov-card__tag">PRIORITY AREA</span>
                </div>
                <h3 className="aq-poppins-h3" style={{ marginBottom: '0.9rem', color: 'var(--neom-ink)' }}>
                  {item.title}
                </h3>

                <div className="aq-resp-card__boxes">
                  <div className="aq-resp-box">
                    <span className="aq-resp-box__lbl">GUIDING PRINCIPLE</span>
                    <p>{item.principle}</p>
                  </div>
                  <div className="aq-resp-box aq-resp-box--next">
                    <span className="aq-resp-box__lbl">INTENDED NEXT STEP</span>
                    <p>{item.nextStep}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. RAINFOREST CLOSING CTA
          ===================================================================== */}
      <section className="section band-rainforest-cta" aria-labelledby="sust-closing-heading">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="aq-micro-mint" style={{ display: 'inline-block', marginBottom: '0.85rem' }}>
                SPECIFY FIT-FOR-PURPOSE PANELS
              </span>
              <h2 id="sust-closing-heading" className="aq-disp-h2" style={{ marginBottom: '0.85rem' }}>
                <span className="aq-disp-h2__white">Need Clear Guidance</span>
                <span className="aq-disp-h2__mint">For Your Next Project?</span>
              </h2>
              <p style={{ color: 'var(--neom-dim-light)', margin: 0, maxWidth: '54ch' }}>
                Speak directly with our technical desk about exposure conditions, calibrated
                thicknesses and verified specifications across STARWOOD and NEOM Panel lines.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', alignItems: 'flex-start' }}>
              <div className="btn-group">
                <Link href="/contact?category=Project+Supply" className="btn btn-mint">
                  <span>Discuss Specification</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/products" className="btn btn-outline-light">
                  Explore Panel Lines
                </Link>
              </div>
              <div className="btn-group">
                <a href={COMPANY_INFO.phoneHref} className="aq-line-btn aq-line-btn--light">
                  <Phone size={14} />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppHref('general')}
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
