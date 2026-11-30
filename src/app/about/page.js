import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  COMPANY_MISSION_POINTS,
  COMPANY_VALUES,
  GOVERNANCE_PILLARS,
  MANUFACTURING_APPROACH_STEPS,
  CORE_CAPABILITIES,
  PRODUCT_DEVELOPMENT_CONSIDERATIONS
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import LeadershipShowcaseClient from '@/components/LeadershipShowcaseClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'About NEOM Panels | Engineered Wood Panel Expertise',
  description:
    'NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company focused on material research, product development, panel engineering, manufacturing expertise, leadership & governance.',
  path: '/about'
});

const CAPABILITY_EXAMPLES = {
  '01': 'Evaluating veneer species, moisture behaviour and emerging fibre/board substrates before introducing new grades.',
  '02': 'Structuring STARWOOD across SELECT, SIGNATURE and SUPREME tiers around distinct furniture and joinery needs.',
  '03': 'Balancing cross-laminated veneer core plies and resin selection for clean CNC routing and reliable screw holding.',
  '04': 'Coordinating multi-daylight hydraulic pressing, post-press conditioning and calibration routines.',
  '05': 'Aligning custom or OEM panel specifications with vetted partner production schedules where commercially viable.',
  '06': 'Supporting dealers, furniture workshops, packing businesses and project procurement teams with clear specifications.'
};

export default function AboutPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>About NEOM Panels</span>
          </nav>

          <span className="eyebrow">About NEOM Panels Pvt. Ltd.</span>
          <h1 className="display-xl" style={{ marginBottom: '0.85rem', maxWidth: '24ch' }}>
            An engineered materials company built around <em>panel expertise.</em>
          </h1>
          <p className="lead" style={{ marginBottom: '1.75rem' }}>
            NEOM Panels is focused on the engineered wood panel industry through research, product
            development, engineering, manufacturing expertise and commercial solutions.
          </p>
          <div className="btn-group">
            <a href="#leadership" className="btn btn-light btn-sm">
              Leadership &amp; Governance
            </a>
            <a href="#manufacturing" className="btn btn-outline-light btn-sm">
              Manufacturing &amp; Capabilities
            </a>
            <a href="#vision-mission" className="btn btn-outline-light btn-sm">
              Vision, Mission &amp; Values
            </a>
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW + FACILITY PHOTOGRAPH */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">Company Overview</span>
              <h2 className="display-lg" style={{ marginBottom: '1rem' }}>
                Every panel decision begins with understanding the material.
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                NEOM Panels Pvt. Ltd. is an India-origin company focused on engineered wood panels,
                panel material development, manufacturing expertise, product solutions and
                market-oriented business development.
              </p>
              <p className="body-muted" style={{ marginBottom: '1rem' }}>
                Our focus extends beyond individual products to understanding the materials,
                constructions, grades, applications and evolving requirements of the panel
                industry.
              </p>
              <p className="body-muted" style={{ margin: 0 }}>
                Before product selection, manufacturing or commercial commitments, we evaluate the
                panel&apos;s construction, machining method, moisture exposure and intended service
                life.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <figure className="doc-figure">
                <img
                  src="/assets/neom-real/neom-facility-overview.jpg"
                  alt="NEOM Panels manufacturing hall with organized wood panel bundles"
                  width={960}
                  height={600}
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption">
                  <strong>Manufacturing Foundation · India:</strong> Organized production hall and
                  staged panel inventory supporting commercial, hardwood and packaging grades.
                </figcaption>
              </figure>

              <div
                className="arch-card"
                style={{
                  backgroundColor: 'var(--neom-color-paper)',
                  borderLeft: '3px solid var(--neom-color-brass-accent)'
                }}
              >
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 4 }}>
                  Our Purpose
                </span>
                <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--neom-color-ink)' }}>
                  To develop relevant, dependable and application-oriented engineered wood panel
                  solutions through material understanding, product development, manufacturing
                  expertise and responsible business growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIX CAPABILITIES PAIRED WITH SPECIFIC EXAMPLES */}
      <section className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Core Capabilities in Practice</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Six integrated disciplines—paired with practical examples.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Each capability connects material science with everyday buyer and manufacturing
                requirements.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {CORE_CAPABILITIES.map((cap) => (
              <article key={cap.index} className="arch-card" style={{ justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', marginBottom: 6 }}>
                    {cap.index} · Capability
                  </span>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.45rem' }}>{cap.title}</h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.92rem' }}>
                    {cap.summary}
                  </p>
                </div>

                <div
                  style={{
                    background: 'var(--neom-color-paper)',
                    borderTop: '1px solid var(--neom-color-rule-graphite)',
                    padding: '0.75rem 0.85rem',
                    borderRadius: 2,
                    fontSize: '0.85rem',
                    color: 'var(--neom-color-ink)'
                  }}
                >
                  <strong style={{ color: 'var(--neom-color-forest)' }}>In practice: </strong>
                  {CAPABILITY_EXAMPLES[cap.index] || cap.detail}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP — REAL PEOPLE & DOCUMENTED ROLES */}
      <section id="leadership" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Leadership &amp; Direction</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Guided by defined executive responsibilities.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels is led by a management team uniting strategic direction, factory and
                supply operations, financial discipline and digital systems.
              </p>
            </div>
          </div>

          <LeadershipShowcaseClient />
        </div>
      </section>

      {/* VISION, MISSION & VALUES */}
      <section id="vision-mission" className="section section-ivory section-border-bottom">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '3rem' }}>
            <div className="arch-card" style={{ backgroundColor: 'var(--neom-color-forest)', color: 'var(--neom-color-white)', borderColor: 'var(--neom-color-forest)' }}>
              <span className="mono-label" style={{ color: 'var(--neom-color-brass-text-light)', marginBottom: '0.6rem' }}>
                Our Vision
              </span>
              <h2 style={{ fontSize: '1.65rem', color: 'var(--neom-color-white)', marginBottom: '0.85rem' }}>
                Trusted, scalable and internationally relevant.
              </h2>
              <p style={{ margin: 0, fontSize: '1rem', color: 'rgba(247,245,239,0.9)', lineHeight: 1.65 }}>
                To build NEOM Panels into a trusted, scalable and internationally relevant
                engineered wood panel company originating from India.
              </p>
            </div>

            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.6rem' }}>
                Our Mission
              </span>
              <ul className="check-list">
                {COMPANY_MISSION_POINTS.map((point) => (
                  <li key={point}>
                    <span className="check-list-dot" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <span className="eyebrow">Corporate Values</span>
          <h2 className="display-lg" style={{ marginBottom: '1.5rem' }}>
            Seven principles guiding commercial and operational decisions.
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.15rem'
            }}
          >
            {COMPANY_VALUES.map((val) => (
              <div key={val.title} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.35rem' }}>
                  {val.number}
                </span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{val.title}</h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOVERNANCE */}
      <section id="governance" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Corporate Governance</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                A structured, accountable approach to growth.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Presenting verified specifications, clear executive ownership and disciplined
                partner relationships designed for long-term corporate maturity.
              </p>
            </div>
          </div>

          <div className="grid-4">
            {GOVERNANCE_PILLARS.map((item, idx) => (
              <div key={item.title} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.4rem' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="heading-sm" style={{ marginBottom: '0.4rem' }}>{item.title}</h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANUFACTURING & PROCESS WORKFLOW */}
      <section id="manufacturing" className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="eyebrow">Manufacturing &amp; Coordination</span>
              <h2 className="display-lg" style={{ color: 'var(--neom-color-white)', marginBottom: '0.85rem' }}>
                Own manufacturing foundation and vetted partner alignment.
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                NEOM Panels combines product construction understanding, own manufacturing
                foundations, contract manufacturing arrangements and vetted manufacturing partner
                relationships.
              </p>
              <p className="body-muted" style={{ margin: 0 }}>
                We distinguish transparently between own manufacturing, contract manufacturing,
                partner production and commercial supply—confirming production origin and verified
                specifications for every enquiry.
              </p>
            </div>

            <div className="grid-2" style={{ gap: '0.9rem' }}>
              <figure className="doc-figure" style={{ borderColor: 'rgba(247,245,239,0.2)' }}>
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Multi-daylight hydraulic hot-pressing line"
                  width={640}
                  height={420}
                  loading="lazy"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption" style={{ fontSize: '0.8rem' }}>
                  Hydraulic hot-pressing &amp; platen bonding.
                </figcaption>
              </figure>
              <figure className="doc-figure" style={{ borderColor: 'rgba(247,245,239,0.2)' }}>
                <img
                  src="/assets/neom-real/neom-production-stacks.jpg"
                  alt="Calibrated panel stacks staged for inspection"
                  width={640}
                  height={420}
                  loading="lazy"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
                <figcaption className="doc-figure-caption" style={{ fontSize: '0.8rem' }}>
                  Dimensional review &amp; bundle staging.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid-3">
            {MANUFACTURING_APPROACH_STEPS.map((st) => (
              <div key={st.step} className="arch-card-dark">
                <span className="mono-label" style={{ color: 'var(--neom-color-brass-text-light)', display: 'block', marginBottom: 6 }}>
                  Step {st.step}
                </span>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--neom-color-white)', marginBottom: '0.4rem' }}>
                  {st.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3.25rem', paddingTop: '2.5rem', borderTop: '1px solid var(--neom-hairline-dark)' }}>
            <span className="eyebrow">Product Development Framework</span>
            <h3 className="display-md" style={{ color: 'var(--neom-linen)', marginBottom: '0.75rem' }}>
              Ten engineering dimensions evaluated in every panel program.
            </h3>
            <p className="body-muted" style={{ marginBottom: '1.75rem' }}>
              Before a panel grade is specified or produced, our team evaluates structural,
              machining, moisture and commercial parameters together:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {PRODUCT_DEVELOPMENT_CONSIDERATIONS.map((item, idx) => (
                <span
                  key={item}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.55rem 1rem',
                    border: '1px solid var(--neom-hairline-dark)',
                    backgroundColor: 'rgba(243, 239, 230, 0.04)',
                    fontSize: '0.86rem',
                    color: 'var(--neom-linen)'
                  }}
                >
                  <span style={{ color: 'var(--neom-brass-light)', fontSize: '0.75rem', fontWeight: 600 }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link href="/contact" className="btn btn-light">
              Connect with Our Team
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
