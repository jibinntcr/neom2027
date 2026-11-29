import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { INDUSTRIES_LIST, getWhatsAppHref } from '@/lib/neom-data';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Industries & Applications | NEOM Panels',
  description:
    'Materials for the industries that build, create and move — Construction & Building, Furniture Manufacturing, Interior & Design, Modular Furniture, Industrial Packaging, Commercial Projects and Project Supply.',
  path: '/industries'
});

const PROJECT_SUPPLY_PILLARS = [
  'Material selection',
  'Product specifications',
  'Quantity requirements',
  'Project schedules',
  'Procurement coordination',
  'Product availability',
  'Supplier/manufacturer coordination'
];

export default function IndustriesPage() {
  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Industries &amp; Applications</span>
          </nav>
          <span className="eyebrow">Industries &amp; Applications</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            MATERIALS FOR THE INDUSTRIES THAT BUILD, CREATE AND MOVE.
          </h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>
            Helping buyers, specifiers, manufacturers and project teams understand where NEOM
            Panels&apos; engineered wood materials and panel solutions fit best.
          </p>
          <div className="btn-group">
            <Link href="/contact?category=Project+Supply" className="btn btn-gold">
              Tell Us About Your Application
              <ArrowRight size={16} />
            </Link>
            <a
              href={getWhatsAppHref('project')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <PhoneCall size={15} />
              WhatsApp Project Desk
            </a>
          </div>
        </div>
      </section>

      {/* 7 INDUSTRY SECTIONS */}
      <section className="section section-ivory">
        <div className="container" style={{ display: 'grid', gap: '2.5rem' }}>
          {INDUSTRIES_LIST.map((industry, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={industry.id}
                id={industry.id}
                className="arch-card"
                style={{ padding: 0, overflow: 'hidden' }}
              >
                <div
                  className="grid-2"
                  style={{
                    gap: 0,
                    alignItems: 'stretch'
                  }}
                >
                  <div
                    style={{
                      order: isReversed ? 2 : 1,
                      minHeight: 280,
                      background: 'var(--ivory-100)'
                    }}
                  >
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  <div
                    style={{
                      order: isReversed ? 1 : 2,
                      padding: 'clamp(1.75rem, 3.5vw, 3rem)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    <span
                      className="mono-label"
                      style={{ color: 'var(--gold-600)', marginBottom: '0.6rem' }}
                    >
                      {industry.index} / INDUSTRY APPLICATION
                    </span>
                    <h2 className="font-serif" style={{ fontSize: '1.9rem', marginBottom: '0.85rem' }}>
                      {industry.title}
                    </h2>
                    <p
                      style={{
                        fontSize: '0.98rem',
                        fontWeight: 500,
                        color: 'var(--charcoal-900)',
                        margin: '0 0 0.75rem'
                      }}
                    >
                      {industry.shortDesc}
                    </p>
                    <p className="body-muted" style={{ margin: '0 0 1.25rem' }}>
                      {industry.detail}
                    </p>

                    <ul className="check-list" style={{ marginBottom: '1.5rem' }}>
                      {industry.applications.map((app) => (
                        <li key={app} style={{ fontSize: '0.88rem' }}>
                          <span className="check-list-dot" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>

                    <div>
                      <Link
                        href={`/contact?category=Project+Supply&product=${encodeURIComponent(
                          industry.title
                        )}`}
                        className="btn-ghost"
                      >
                        Discuss {industry.title} Requirements
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROJECT SUPPLY COORDINATION */}
      <section className="section section-forest">
        <div className="container">
          <div className="grid-split" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Project Supply</span>
              <h2 className="display-md" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
                STRUCTURED ENGAGEMENT FOR PROJECT &amp; PROCUREMENT TEAMS.
              </h2>
              <p className="lead" style={{ marginBottom: '1.25rem' }}>
                NEOM Panels engages directly with project buyers, procurement teams, builders,
                contractors and furniture manufacturers to align product specifications with
                practical schedules.
              </p>
              <p className="body-muted" style={{ marginBottom: '2rem' }}>
                Logistics, dispatch timelines and delivery arrangements are confirmed specifically
                against verified project location, volume and production readiness.
              </p>
              <Link href="/contact?category=Project+Supply" className="btn btn-gold">
                Tell Us About Your Application
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="arch-card-dark">
              <span
                className="mono-label"
                style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '1rem' }}
              >
                Project Coordination Scope
              </span>
              <ul className="check-list">
                {PROJECT_SUPPLY_PILLARS.map((item) => (
                  <li key={item}>
                    <span className="check-list-dot" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
