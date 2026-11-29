import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  COMPANY_MISSION_POINTS,
  COMPANY_VALUES,
  GOVERNANCE_PILLARS,
  MANUFACTURING_APPROACH_STEPS,
  CORE_CAPABILITIES
} from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';
import LeadershipShowcaseClient from '@/components/LeadershipShowcaseClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'About NEOM Panels | Engineered Wood Panel Expertise',
  description:
    'NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company focused on material research, product development, panel engineering, manufacturing expertise, leadership & governance.',
  path: '/about'
});

const MANUFACTURING_AREAS = [
  'Material selection',
  'Product construction',
  'Veneer and core understanding',
  'Bonding systems',
  'Product specifications',
  'Manufacturing processes',
  'Product requirements',
  'Process alignment',
  'Quality considerations',
  'Manufacturing coordination',
  'Contract manufacturing',
  'Production partnerships'
];

export default function AboutPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About NEOM Panels</span>
          </nav>
          <span className="eyebrow">About NEOM Panels</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            AN ENGINEERED MATERIALS COMPANY BUILT AROUND PANEL EXPERTISE.
          </h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>
            NEOM Panels is focused on the engineered wood panel industry through research, product
            development, engineering, manufacturing expertise and commercial solutions.
          </p>
          <div className="btn-group">
            <a href="#leadership" className="btn btn-gold btn-sm">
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

      {/* COMPANY OVERVIEW & PURPOSE */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="grid-split">
            <div>
              <span className="eyebrow">Company Overview</span>
              <h2 className="display-md" style={{ marginBottom: '1.25rem' }}>
                EVERY PRODUCT BEGINS WITH UNDERSTANDING.
              </h2>
              <p className="lead" style={{ marginBottom: '1.15rem' }}>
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
                We aim to develop a business built on product knowledge, quality, manufacturing
                relationships, commercial discipline and long-term customer and partner
                relationships.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="arch-card" style={{ borderLeft: '3px solid var(--gold-500)' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.5rem' }}>
                  Our Purpose
                </span>
                <p style={{ margin: 0, fontSize: '1.05rem', color: 'var(--forest-950)', lineHeight: 1.65 }}>
                  To develop relevant, dependable and application-oriented engineered wood panel
                  solutions through material understanding, product development, manufacturing
                  expertise and responsible business growth.
                </p>
              </div>
              <div className="arch-card" style={{ backgroundColor: 'var(--ivory-50)' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.5rem' }}>
                  Our Philosophy
                </span>
                <p style={{ margin: 0, fontSize: '0.96rem', color: 'var(--charcoal-700)', lineHeight: 1.68 }}>
                  Before product selection, manufacturing or commercial decisions, we believe in
                  understanding the material, its construction, its application, its requirements
                  and the purpose it is expected to serve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION, MISSION & VALUES */}
      <section id="vision-mission" className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '3.5rem' }}>
            <div className="arch-card" style={{ backgroundColor: 'var(--forest-900)', color: 'var(--white)', borderColor: 'var(--forest-900)' }}>
              <span className="mono-label" style={{ color: 'var(--gold-400)', marginBottom: '0.75rem' }}>
                Our Vision
              </span>
              <h2 className="font-serif" style={{ fontSize: '1.85rem', color: 'var(--white)', marginBottom: '1rem' }}>
                Trusted, Scalable &amp; Internationally Relevant
              </h2>
              <p style={{ margin: 0, fontSize: '1.02rem', color: 'rgba(250,248,244,0.86)', lineHeight: 1.7 }}>
                To build NEOM Panels into a trusted, scalable and internationally relevant
                engineered wood panel company originating from India.
              </p>
            </div>

            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.75rem' }}>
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

          <span className="eyebrow">Our Values</span>
          <h2 className="display-md" style={{ marginBottom: '2rem' }}>
            SEVEN PRINCIPLES GUIDING EVERY DECISION.
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {COMPANY_VALUES.map((val) => (
              <div key={val.title} className="arch-card" style={{ padding: '1.5rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.5rem' }}>
                  {val.number}
                </span>
                <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
                  {val.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP & GOVERNANCE — MANDATORY SUBSTANTIAL SECTION */}
      <section id="leadership" className="section section-white section-border-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Leadership &amp; Direction</span>
              <h2 className="display-lg" style={{ marginBottom: '0.75rem' }}>
                BUILDING WITH EXPERIENCE. GROWING WITH PURPOSE.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels is guided by a leadership team bringing together strategic vision,
                operational management, financial discipline, commercial experience and
                technology-driven thinking.
              </p>
            </div>
          </div>

          <LeadershipShowcaseClient />
        </div>
      </section>

      {/* GOVERNANCE */}
      <section id="governance" className="section section-ivory section-border-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Corporate Governance</span>
              <h2 className="display-md" style={{ marginBottom: '0.75rem' }}>
                A STRUCTURED APPROACH TO GROWTH.
              </h2>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels aims to build a business structure that supports responsible growth,
                clear decision-making, operational discipline and accountability.
              </p>
            </div>
          </div>

          <div className="grid-4">
            {GOVERNANCE_PILLARS.map((item, idx) => (
              <div key={item.title} className="arch-card" style={{ padding: '1.4rem' }}>
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.5rem' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="heading-sm" style={{ marginBottom: '0.45rem', color: 'var(--forest-950)' }}>
                  {item.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANUFACTURING & CAPABILITIES */}
      <section id="manufacturing" className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ marginBottom: '3.25rem' }}>
            <div>
              <span className="eyebrow">Manufacturing &amp; Capabilities</span>
              <h2 className="display-lg" style={{ marginBottom: '1rem' }}>
                PRODUCT CONSTRUCTION, MANUFACTURING &amp; PARTNER ALIGNMENT.
              </h2>
              <p className="lead" style={{ marginBottom: '1.15rem' }}>
                NEOM Panels combines product construction understanding, own manufacturing
                foundations, contract manufacturing arrangements and vetted manufacturing partner
                relationships.
              </p>
              <p className="body-muted" style={{ margin: 0 }}>
                We clearly distinguish between own manufacturing, contract manufacturing, partner
                production and commercial supply—confirming exact production origin and verified
                specifications for each product and enquiry.
              </p>
            </div>

            <div className="arch-card-dark">
              <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '1rem' }}>
                Manufacturing Capability Scope
              </span>
              <div className="grid-2" style={{ gap: '0.6rem 1.25rem' }}>
                {MANUFACTURING_AREAS.map((area) => (
                  <div
                    key={area}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.9rem',
                      color: 'rgba(250,248,244,0.86)'
                    }}
                  >
                    <span className="check-list-dot" style={{ marginTop: 0 }} />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Real Manufacturing to Dispatch Visual Gallery */}
          <div className="grid-4" style={{ marginBottom: '3rem' }}>
            <figure style={{ margin: 0 }}>
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', border: '1px solid rgba(199,168,111,0.3)' }}>
                <img
                  src="/assets/neom-real/neom-facility-overview.jpg"
                  alt="Manufacturing hall with organized engineered wood panel stacks"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <figcaption className="mono-label" style={{ color: 'rgba(250,248,244,0.72)', marginTop: '0.6rem', fontSize: '0.68rem' }}>
                01 · Production Hall &amp; Inventory
              </figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', border: '1px solid rgba(199,168,111,0.3)' }}>
                <img
                  src="/assets/neom-real/neom-hot-press-machinery.jpg"
                  alt="Multi-daylight hydraulic hot-pressing line for engineered wood panels"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <figcaption className="mono-label" style={{ color: 'rgba(250,248,244,0.72)', marginTop: '0.6rem', fontSize: '0.68rem' }}>
                02 · Hydraulic Hot-Pressing Line
              </figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', border: '1px solid rgba(199,168,111,0.3)' }}>
                <img
                  src="/assets/neom-real/neom-production-stacks.jpg"
                  alt="Finished multi-ply wood panel bundles prepared for inspection and dispatch"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <figcaption className="mono-label" style={{ color: 'rgba(250,248,244,0.72)', marginTop: '0.6rem', fontSize: '0.68rem' }}>
                03 · Finished Panel Bundles
              </figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', border: '1px solid rgba(199,168,111,0.3)' }}>
                <img
                  src="/assets/neom-real/neom-dispatch-loading.jpg"
                  alt="Illustrative warehouse staging and palletised panel loading onto transport truck"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <figcaption className="mono-label" style={{ color: 'rgba(250,248,244,0.72)', marginTop: '0.6rem', fontSize: '0.68rem' }}>
                04 · Staging &amp; Dispatch Loading
              </figcaption>
            </figure>
          </div>

          {/* 6-Stage Manufacturing Approach */}
          <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '1.15rem' }}>
            Six-Stage Manufacturing &amp; Supply Coordination Approach
          </span>
          <div className="grid-3">
            {MANUFACTURING_APPROACH_STEPS.map((st) => (
              <div key={st.step} className="arch-card-dark">
                <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '0.5rem' }}>
                  STEP {st.step}
                </span>
                <h3 className="font-serif" style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '0.5rem' }}>
                  {st.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.75rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link href="/products" className="btn btn-gold">
              Explore Products &amp; Panel Solutions
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact?category=Manufacturing+Partnership" className="btn btn-outline-light">
              Discuss Manufacturing &amp; Supply
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
