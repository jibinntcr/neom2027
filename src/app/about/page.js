import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  COMPANY_MISSION_POINTS,
  COMPANY_VALUES,
  GOVERNANCE_PILLARS,
  MANUFACTURING_APPROACH_STEPS,
  CORE_CAPABILITIES,
  PRODUCT_DEVELOPMENT_CONSIDERATIONS,
  getWhatsAppHref
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import LeadershipShowcaseClient from '@/components/LeadershipShowcaseClient';
import { WhatsAppIcon } from '@/components/BrandIcons';

export const metadata = buildPageMetadata({
  absoluteTitle: 'About NEOM Panels | Sustainable Engineered Wood Panel Expertise',
  description:
    'NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company focused on responsible timber yield, material research, product development, panel engineering, manufacturing expertise, leadership & governance.',
  path: '/about'
});

const CAPABILITY_EXAMPLES = {
  '01': 'Evaluating veneer species, moisture equilibrium and agro-forestry substrates before introducing new grades.',
  '02': 'Structuring STARWOOD across SELECT, SIGNATURE and SUPREME tiers around distinct furniture and joinery lifecycles.',
  '03': 'Balancing 0°/90° cross-laminated veneer core plies and resin cure for clean CNC routing and superior screw holding.',
  '04': 'Coordinating multi-daylight hydraulic hot-pressing, post-press conditioning and ±0.3 mm calibration routines.',
  '05': 'Aligning custom OEM or private-label panel specifications with vetted partner production lines.',
  '06': 'Supporting dealers, furniture factories, packaging teams and project specifiers with honest grade clarity.'
};

const ABOUT_TELEMETRY = [
  {
    num: '06',
    unit: 'CORE CAPABILITIES',
    label: 'Integrated R&D, panel engineering, pressing & contract supply'
  },
  {
    num: '07',
    unit: 'GUIDING VALUES',
    label: 'Integrity, quality, reliability, responsibility & long-term partnership'
  },
  {
    num: '10',
    unit: 'SPEC DIMENSIONS',
    label: 'Material, core, bonding & moisture parameters verified per program'
  },
  {
    num: 'IN',
    unit: 'INDIA ORIGIN',
    label: 'Domestic manufacturing foundation with scalable export readiness'
  }
];

export default function AboutPage() {
  return (
    <main>
      {/* =====================================================================
          01. DEEP BIOSPHERE ARCHITECTURAL SPLIT HERO
          ===================================================================== */}
      <section className="aq-about-hero" aria-labelledby="about-hero-heading">
        <div className="aq-about-hero__bg" aria-hidden="true">
          <div className="aq-hero-reticle aq-hero-reticle--tl">
            <span className="aq-reticle-mark">+</span>
            <span className="aq-reticle-text">ORIGIN · INDIA ENGINEERED TIMBER</span>
          </div>
          <div className="aq-hero-reticle aq-hero-reticle--tr">
            <span className="aq-reticle-mark">+</span>
            <span className="aq-reticle-text">STEWARDSHIP · SDG 12 · 9 · 15</span>
          </div>
        </div>

        <div className="container aq-about-hero__container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-mint)', fontWeight: 600 }}>About NEOM Panels</span>
          </nav>

          <div className="aq-about-hero__grid">
            <div className="aq-about-hero__copy">
              <span className="hero3d__eyebrow">
                <span className="aq-live-dot" aria-hidden="true" />
                <span>CORPORATE DOSSIER · NEOM PANELS PVT. LTD.</span>
              </span>

              <h1 id="about-hero-heading" className="aq-hero-disp">
                <span className="aq-hero-disp__white">BUILT AROUND</span>
                <span className="aq-hero-disp__mint">PANEL SCIENCE &amp; STEWARDSHIP.</span>
              </h1>

              <p className="aq-about-hero__lead">
                NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company uniting
                material research, cross-laminated panel engineering, disciplined manufacturing and
                transparent commercial supply across furniture, architecture and industrial
                packaging.
              </p>

              <div className="btn-group">
                <a href="#manufacturing" className="btn btn-mint btn-sm">
                  <span>Manufacturing &amp; Capabilities</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a href="#leadership" className="btn btn-outline-light btn-sm">
                  Leadership Team
                </a>
                <a href="#vision-mission" className="btn btn-outline-light btn-sm">
                  Vision &amp; 7 Values
                </a>
              </div>
            </div>

            <figure className="aq-about-hero__plate">
              <div className="aq-about-hero__plate-media">
                <img
                  src="/assets/neom-real/neom-facility-overview.jpg"
                  alt="NEOM Panels manufacturing hall with organized engineered wood panel bundles"
                  width={1200}
                  height={800}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="aq-about-hero__plate-badge">
                  <span className="aq-live-dot" aria-hidden="true" />
                  <span>PLATE 00 · MANUFACTURING FOUNDATION</span>
                </span>
              </div>
              <figcaption className="aq-about-hero__plate-bar">
                <div>
                  <span className="aq-about-hero__plate-kicker">OWN &amp; VETTED PARTNER LINES</span>
                  <span className="aq-about-hero__plate-title">
                    Conditioned Veneer, Pressing &amp; Calibrated Staging
                  </span>
                </div>
                <Link href="/products" className="aq-line-btn aq-line-btn--light">
                  <span>Portfolio</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </figcaption>
            </figure>
          </div>

          <div className="aq-hero-ruler" aria-hidden="true">
            <div className="aq-hero-ruler__ticks" />
            <div className="aq-hero-ruler__meta">
              <span>FIG. 00 — CORPORATE MONOGRAPH · NEOM PANELS PVT. LTD.</span>
              <span>RESEARCH · ENGINEERING · MANUFACTURING · SUPPLY</span>
              <span>LONG-CYCLE SUSTAINABLE TIMBER</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01B. 4-COLUMN ANTON CORPORATE TELEMETRY STRIP
          ===================================================================== */}
      <section className="aq-telemetry-strip" aria-label="NEOM corporate overview metrics">
        <div className="container">
          <div className="aq-telemetry-grid">
            {ABOUT_TELEMETRY.map((item) => (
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
          02. BOTANICAL SAGE-MINT FIELD-SHEET: COMPANY OVERVIEW & PURPOSE
          ===================================================================== */}
      <section className="section band-topopaper" aria-labelledby="overview-heading">
        <span className="aq-corner-plus aq-corner-plus--tl" aria-hidden="true">+</span>
        <span className="aq-corner-plus aq-corner-plus--tr" aria-hidden="true">+</span>

        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 01 — COMPANY OVERVIEW &amp; MATERIAL PHILOSOPHY</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">FOUNDATION</span>
          </div>

          <div className="aq-about-overview">
            <div className="aq-about-overview__copy">
              <h2 id="overview-heading" className="aq-poppins-h2" style={{ marginBottom: '1rem' }}>
                Every panel decision begins with understanding the material.
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                NEOM Panels Pvt. Ltd. is an India-origin company focused on engineered wood panels,
                panel material development, manufacturing expertise, product solutions and
                market-oriented business development.
              </p>
              <p className="body-muted" style={{ marginBottom: '1rem' }}>
                Our work extends far beyond trading commodity sheets—we study veneer species, core
                density, bonding chemistry, moisture equilibrium and machining tolerances so every
                board performs across decades of real service.
              </p>
              <p className="body-muted" style={{ marginBottom: '1.65rem' }}>
                Before product selection, manufacturing or commercial commitments, we evaluate the
                panel&apos;s cross-ply architecture, CNC/joinery machining method, environmental
                exposure and intended lifecycle.
              </p>

              {/* Rainforest Purpose Monograph Callout */}
              <div className="aq-purpose-card">
                <div className="aq-purpose-card__head">
                  <span className="aq-micro-mint">CORPORATE PURPOSE · STEWARDSHIP</span>
                  <span className="aq-purpose-card__plus" aria-hidden="true">+</span>
                </div>
                <p className="aq-purpose-card__text">
                  To develop relevant, dependable and application-oriented engineered wood panel
                  solutions through material understanding, calibrated product development,
                  manufacturing discipline and responsible business growth.
                </p>
              </div>
            </div>

            <div className="aq-about-diptych">
              <figure className="aq-diptych-card aq-paper-card">
                <div className="aq-diptych-card__media">
                  <img
                    src="/assets/starwoods-brand-showcase.jpg"
                    alt="Multi-ply wood panel edges and hardwood sample blocks verified with a calliper"
                    width={960}
                    height={620}
                    loading="eager"
                    decoding="async"
                  />
                  <span className="aq-plate-tag">PLATE 01 · R&amp;D</span>
                </div>
                <figcaption className="aq-diptych-card__caption">
                  <strong>Material &amp; Calliper Verification:</strong> Inspecting cross-laminated
                  core density, glue-line integrity and face veneer smoothness before batch release.
                </figcaption>
              </figure>

              <figure className="aq-diptych-card aq-paper-card">
                <div className="aq-diptych-card__media">
                  <img
                    src="/assets/neom-real/neom-hardwood-panels.jpg"
                    alt="Organized hardwood plywood stacks inside the NEOM manufacturing facility"
                    width={960}
                    height={620}
                    loading="eager"
                    decoding="async"
                  />
                  <span className="aq-plate-tag">PLATE 02 · STAGING</span>
                </div>
                <figcaption className="aq-diptych-card__caption">
                  <strong>Structured Grade Inventory:</strong> Flat-skid conditioning across
                  Commercial Plywood, Hardwood Panels, STARWOOD tiers and NEOM Packing Grade.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. DEEP BIOSPHERE 6-CAPABILITY SCIENTIFIC MATRIX
          ===================================================================== */}
      <section className="section band-biosphere" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 02 — CORE CAPABILITIES IN PRACTICE</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">06 DISCIPLINES</span>
          </div>

          <div className="grid-split" style={{ marginBottom: '2.5rem', alignItems: 'end' }}>
            <div>
              <h2 id="capabilities-heading" className="aq-disp-h2">
                <span className="aq-disp-h2__white">SIX INTEGRATED DISCIPLINES.</span>
                <span className="aq-disp-h2__mint">PROVEN ON THE SHOP FLOOR.</span>
              </h2>
            </div>
            <div>
              <p className="aq-light-muted" style={{ margin: 0 }}>
                Each capability connects laboratory material understanding with practical factory
                pressing, CNC fabrication and commercial project schedules.
              </p>
            </div>
          </div>

          <div className="aq-cap-grid">
            {CORE_CAPABILITIES.map((cap) => (
              <article key={cap.index} className="aq-cap-card">
                <div>
                  <div className="aq-cap-card__top">
                    <span className="aq-cap-card__num">{cap.index}</span>
                    <span className="aq-cap-card__code">CAPABILITY {cap.index}</span>
                    <span className="aq-cap-card__plus" aria-hidden="true">+</span>
                  </div>
                  <h3 className="aq-cap-card__title">{cap.title}</h3>
                  <p className="aq-cap-card__summary">{cap.summary}</p>
                </div>

                <div className="aq-cap-card__practice">
                  <span className="aq-cap-card__practice-label">IN PRACTICE</span>
                  <p>{CAPABILITY_EXAMPLES[cap.index] || cap.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. BOTANICAL FIELD-SHEET: EXECUTIVE LEADERSHIP & DIRECTION
          ===================================================================== */}
      <section
        id="leadership"
        className="section band-topopaper band-topopaper--light"
        aria-labelledby="leadership-heading"
      >
        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 03 — LEADERSHIP &amp; EXECUTIVE OWNERSHIP</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">MANAGEMENT BOARD</span>
          </div>

          <div className="section-header">
            <div className="section-header-copy">
              <h2 id="leadership-heading" className="aq-poppins-h2" style={{ marginBottom: '0.55rem' }}>
                Guided by defined executive responsibilities.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                NEOM Panels is led by an executive team uniting corporate strategy, factory and
                supply operations, financial governance and digital systems.
              </p>
            </div>
            <Link href="/leadership" className="aq-line-btn">
              <span>Dedicated Leadership Directory</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <LeadershipShowcaseClient />

          {/* Recent Leadership Forum & Conference Gallery Spotlight */}
          <div className="aq-forum-spotlight">
            <div className="aq-forum-spotlight__copy">
              <span className="aq-event-dossier__badge" style={{ marginBottom: '0.65rem' }}>
                <span>NATIONAL CONFERENCE · 15 DECEMBER 2026</span>
              </span>
              <h3 className="aq-poppins-h3" style={{ color: 'var(--neom-ink-light)', marginBottom: '0.45rem' }}>
                Central University of Kerala — &ldquo;Transforming Business for a Sustainable Future&rdquo;
              </h3>
              <p className="aq-light-muted" style={{ margin: '0 0 1.15rem', fontSize: '0.91rem' }}>
                Chief Executive Officer <strong>Mr. Muneer K H</strong> represented NEOM Panels Pvt. Ltd. on
                the invited panel discussion <em>&ldquo;The Future of Business in a Disruptive World:
                Integrating AI, Sustainability, Innovation and Responsible Leadership&rdquo;</em> hosted by
                the School of Business Studies, Central University of Kerala (Kasaragod).
              </p>
              <Link href="/gallery" className="btn btn-mint btn-sm">
                <span>View Full Conference Gallery</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="aq-forum-spotlight__thumbs">
              <Link href="/gallery" className="aq-forum-spotlight__thumb" aria-label="Stage felicitation at Central University of Kerala">
                <img
                  src="/assets/gallery/cuk-2026-felicitation.jpg"
                  alt="Mr. Muneer K H receiving conference memento at Central University of Kerala"
                  width={480}
                  height={320}
                  loading="eager"
                  decoding="async"
                />
              </Link>
              <Link href="/gallery" className="aq-forum-spotlight__thumb" aria-label="Panel discussion address at Central University of Kerala">
                <img
                  src="/assets/gallery/cuk-2026-panel-discussion.jpg"
                  alt="Mr. Muneer K H speaking during panel discussion at Central University of Kerala"
                  width={480}
                  height={320}
                  loading="eager"
                  decoding="async"
                />
              </Link>
              <Link href="/gallery" className="aq-forum-spotlight__thumb" aria-label="Podium address at School of Business Studies CUK">
                <img
                  src="/assets/gallery/cuk-2026-podium-address.jpg"
                  alt="Mr. Muneer K H addressing delegates from School of Business Studies podium"
                  width={480}
                  height={320}
                  loading="eager"
                  decoding="async"
                />
              </Link>
              <Link href="/gallery" className="aq-forum-spotlight__thumb" aria-label="Plenary stage panel lineup at Central Library Hall">
                <img
                  src="/assets/gallery/cuk-2026-plenary-stage.jpg"
                  alt="Panel discussion lineup at Central Library Hall, Central University of Kerala"
                  width={480}
                  height={320}
                  loading="eager"
                  decoding="async"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. LUSH RAINFOREST TOPOGRAPHIC BAND: VISION, MISSION & 7 VALUES
          ===================================================================== */}
      <section
        id="vision-mission"
        className="section band-rainforest"
        aria-labelledby="vision-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 04 — CORPORATE VISION, MISSION &amp; SEVEN VALUES</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">ETHOS 01–07</span>
          </div>

          <div className="aq-vm-grid" style={{ marginBottom: '3.25rem' }}>
            <div className="aq-vision-card">
              <div className="aq-vision-card__top">
                <span className="aq-micro-mint">01 / OUR VISION</span>
                <span className="aq-esg-cell__plus" aria-hidden="true">+</span>
              </div>
              <h2 id="vision-heading" className="aq-disp-h2" style={{ marginBottom: '1rem' }}>
                <span className="aq-disp-h2__white">TRUSTED, SCALABLE &amp;</span>
                <span className="aq-disp-h2__mint">INTERNATIONALLY RELEVANT.</span>
              </h2>
              <p className="aq-vision-card__desc">
                To build NEOM Panels into a trusted, scalable and internationally relevant
                engineered wood panel company originating from India—recognized for grade honesty,
                calibrated quality and sustainable timber stewardship.
              </p>
              <div className="aq-vision-card__footer">
                <Link href="/responsibility" className="aq-line-btn aq-line-btn--light">
                  <span>Responsibility &amp; ESG</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link href="/partnerships" className="aq-line-btn aq-line-btn--light">
                  <span>5-Phase Growth Roadmap</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="aq-mission-card">
              <div className="aq-vision-card__top">
                <span className="aq-micro-mint">02 / OUR MISSION MANDATES</span>
                <span className="aq-mission-card__count">{COMPANY_MISSION_POINTS.length} PILLARS</span>
              </div>
              <ul className="aq-mission-list">
                {COMPANY_MISSION_POINTS.map((point, idx) => (
                  <li key={point}>
                    <span className="aq-mission-list__idx">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="aq-values-header">
            <h3 className="aq-poppins-h3" style={{ color: 'var(--neom-ink-light)', margin: 0 }}>
              Seven principles guiding commercial and operational decisions.
            </h3>
            <span className="aq-micro-mint">VALUES MATRIX 01–07</span>
          </div>

          <div className="aq-values-grid">
            {COMPANY_VALUES.map((val) => (
              <div key={val.title} className="aq-value-card">
                <div className="aq-value-card__top">
                  <span className="aq-value-card__num">{val.number}</span>
                  <span className="aq-esg-cell__plus" aria-hidden="true">+</span>
                </div>
                <h4 className="aq-value-card__title">{val.title}</h4>
                <p className="aq-value-card__desc">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. DEEP BIOSPHERE MANUFACTURING, 6-STEP WORKFLOW & 10 SPEC DIMENSIONS
          ===================================================================== */}
      <section
        id="manufacturing"
        className="section band-biosphere-alt"
        aria-labelledby="manufacturing-heading"
      >
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">FIG. 05 — MANUFACTURING FOUNDATION &amp; PROCESS WORKFLOW</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">PRODUCTION &amp; QC</span>
          </div>

          <div className="grid-split" style={{ marginBottom: '2.5rem', alignItems: 'start' }}>
            <div>
              <h2 id="manufacturing-heading" className="aq-disp-h2" style={{ marginBottom: '1rem' }}>
                <span className="aq-disp-h2__white">OWN MANUFACTURING</span>
                <span className="aq-disp-h2__mint">&amp; VETTED PARTNER ALIGNMENT.</span>
              </h2>
              <p className="aq-light-muted" style={{ marginBottom: '0.9rem' }}>
                NEOM Panels combines deep product construction engineering, own manufacturing
                foundations, contract manufacturing programs and vetted partner production lines.
              </p>
              <p className="aq-light-muted" style={{ margin: 0, opacity: 0.86 }}>
                We distinguish transparently between own production, contract manufacturing and
                commercial supply—confirming production origin, core architecture and verified
                tolerances for every order.
              </p>
            </div>

            <div className="aq-mfg-photos">
              <figure className="aq-mfg-photo">
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Multi-daylight hydraulic hot-pressing line curing cross-ply bonds"
                  width={640}
                  height={420}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                />
                <figcaption>
                  <span>01 · THERMAL CURE</span>
                  Hydraulic hot-pressing &amp; platen bonding
                </figcaption>
              </figure>

              <figure className="aq-mfg-photo">
                <img
                  src="/assets/neom-real/neom-production-stacks.jpg"
                  alt="Calibrated panel stacks staged on level skids for inspection"
                  width={640}
                  height={420}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                />
                <figcaption>
                  <span>02 · CALIBRATION</span>
                  Dimensional review &amp; flat-skid staging
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 6-Step Manufacturing Coordination Matrix */}
          <div className="aq-mfg-steps">
            {MANUFACTURING_APPROACH_STEPS.map((st) => (
              <div key={st.step} className="aq-mfg-step">
                <div className="aq-esg-cell__top">
                  <span className="aq-esg-cell__code">STEP {st.step}</span>
                  <span className="aq-esg-cell__plus" aria-hidden="true">+</span>
                </div>
                <h3 className="aq-mfg-step__title">{st.title}</h3>
                <p className="aq-mfg-step__desc">{st.description}</p>
              </div>
            ))}
          </div>

          {/* 10 Engineering Dimensions Telemetry Ledger */}
          <div className="aq-ten-dims">
            <div className="aq-ten-dims__head">
              <div>
                <span className="aq-micro-mint" style={{ display: 'block', marginBottom: '0.4rem' }}>
                  PRODUCT DEVELOPMENT FRAMEWORK · 10 PARAMETERS
                </span>
                <h3 className="aq-poppins-h3" style={{ color: 'var(--neom-ink-light)', margin: 0 }}>
                  Ten engineering dimensions evaluated in every panel program.
                </h3>
              </div>
              <Link href="/materials-intelligence" className="aq-line-btn aq-line-btn--light">
                <span>Materials Intelligence</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="aq-ten-dims__grid">
              {PRODUCT_DEVELOPMENT_CONSIDERATIONS.map((item, idx) => (
                <div key={item} className="aq-dim-chip">
                  <span className="aq-dim-chip__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="aq-dim-chip__label">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. BOTANICAL SAGE-MINT FIELD-SHEET: CORPORATE GOVERNANCE
          ===================================================================== */}
      <section id="governance" className="section band-topopaper" aria-labelledby="governance-heading">
        <div className="container">
          <div className="aq-fig-rule">
            <span className="aq-fig-rule__code">FIG. 06 — CORPORATE GOVERNANCE &amp; ACCOUNTABILITY</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">04 PILLARS</span>
          </div>

          <div className="section-header">
            <div className="section-header-copy">
              <h2 id="governance-heading" className="aq-poppins-h2" style={{ marginBottom: '0.5rem' }}>
                A structured, accountable approach to growth.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Verified specifications, clear executive ownership and disciplined partner
                relationships built for long-term corporate maturity.
              </p>
            </div>
            <Link href="/governance" className="aq-line-btn">
              <span>Governance Charter</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-4">
            {GOVERNANCE_PILLARS.map((item, idx) => (
              <article key={item.title} className="arch-card aq-paper-card aq-gov-card">
                <div className="aq-gov-card__top">
                  <span className="aq-gov-card__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="aq-gov-card__tag">GOVERNANCE</span>
                </div>
                <h3 className="heading-sm" style={{ marginBottom: '0.45rem' }}>{item.title}</h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.89rem' }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          08. BIOSPHERE RAINFOREST CLOSING PARTNERSHIP & ENQUIRY BAND
          ===================================================================== */}
      <section className="section band-rainforest-cta" aria-labelledby="about-closing-heading">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="aq-micro-mint" style={{ display: 'inline-block', marginBottom: '0.85rem' }}>
                CONNECT WITH NEOM PANELS
              </span>
              <h2 id="about-closing-heading" className="aq-disp-h2" style={{ marginBottom: '0.85rem' }}>
                <span className="aq-disp-h2__white">PARTNER IN MATERIAL</span>
                <span className="aq-disp-h2__mint">EXCELLENCE &amp; SUPPLY.</span>
              </h2>
              <p style={{ color: 'var(--neom-dim-light)', margin: 0, maxWidth: '54ch' }}>
                Whether specifying engineered wood panels for a project, exploring dealer onboarding
                or evaluating contract manufacturing, our executive and technical desk responds
                directly.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', alignItems: 'flex-start' }}>
              <div className="btn-group">
                <Link href="/contact" className="btn btn-mint">
                  <span>Connect with Our Team</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/partnerships" className="btn btn-outline-light">
                  Partnerships &amp; Dealers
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
