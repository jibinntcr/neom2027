import Link from 'next/link';
import { ArrowLeft, Phone, Building2, CheckCircle2, Globe } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';
import { buildPageMetadata, getExecutiveProfileJsonLd } from '@/lib/seo';
import { LinkedInIcon } from '@/components/BrandIcons';

export function buildLeaderMetadata(leader) {
  if (!leader) return {};
  return buildPageMetadata({
    absoluteTitle: `${leader.name} | ${leader.role} | NEOM Panels Pvt. Ltd.`,
    description: leader.metaDescription || leader.overviewBio,
    path: leader.profileHref,
    keywords: leader.keywords || [],
    ogImage: leader.photo,
    ogImageAlt: leader.photoAlt || `${leader.name}, ${leader.role} of NEOM Panels`,
    type: 'profile'
  });
}

export default function ExecutiveProfileTemplate({ leader }) {
  if (!leader) return null;

  const otherLeaders = LEADERSHIP_PROFILES.filter((p) => p.slug !== leader.slug);
  const profileJsonLd = getExecutiveProfileJsonLd(leader);
  const expertiseTags =
    leader.knowsAbout && leader.knowsAbout.length > 0
      ? leader.knowsAbout
      : (leader.responsibilityList || []).slice(0, 5);

  return (
    <main>
      {profileJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
        />
      )}

      {/* 01. EXECUTIVE PROFILE HERO */}
      <section className="page-hero exec-profile-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/leadership">Management &amp; Leadership</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>{leader.name}</span>
          </nav>

          <div className="exec-hero-grid">
            <div className="exec-hero-portrait">
              <img
                src={leader.photo}
                alt={leader.photoAlt}
                width={420}
                height={480}
              />
            </div>

            <div className="exec-hero-meta">
              <span className="exec-role-pill">{leader.role}</span>
              <h1 className="display-xl" style={{ color: '#FAF7F0', marginBottom: '0.5rem' }}>
                {leader.name}
              </h1>
              <p className="exec-designation">{leader.designationFull}</p>
              <p className="mono-label" style={{ color: '#E8CDA4', margin: '0 0 1.15rem' }}>
                {leader.focus}
              </p>
              <p className="lead" style={{ color: 'rgba(243, 239, 230, 0.86)', marginBottom: '1.65rem', maxWidth: '60ch' }}>
                {leader.heroSummary}
              </p>

              <div className="btn-group">
                {leader.linkedin && (
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-light btn-sm"
                  >
                    <LinkedInIcon size={15} /> Connect on LinkedIn
                  </a>
                )}
                {leader.phone && leader.telHref && (
                  <a href={leader.telHref} className="btn btn-outline-light btn-sm">
                    <Phone size={15} /> {leader.phone}
                  </a>
                )}
                <Link href="/contact" className="btn btn-outline-light btn-sm">
                  Contact NEOM Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. DETAILED BIOGRAPHY, RESPONSIBILITIES & KNOWLEDGE PANEL SIDEBAR */}
      <section className="section section-linen section-border-bottom">
        <div className="container">
          <div className="exec-dossier-grid">
            <div className="exec-dossier-main">
              <article className="exec-block">
                <span className="eyebrow">Executive Biography</span>
                <h2 className="display-md" style={{ marginBottom: '1rem' }}>
                  Leadership Focus &amp; Direction
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {leader.biographyParagraphs.map((para, idx) => (
                    <p key={idx} style={{ margin: 0, fontSize: '1.01rem', lineHeight: 1.76, color: 'var(--neom-ink)' }}>
                      {para}
                    </p>
                  ))}
                </div>
              </article>

              {leader.responsibilities?.length > 0 && (
                <article className="exec-block">
                  <span className="eyebrow">Portfolio Scope</span>
                  <h2 className="display-md" style={{ marginBottom: '1.15rem' }}>
                    Core Leadership Responsibilities
                  </h2>
                  <div className="grid-2" style={{ gap: '1.1rem' }}>
                    {leader.responsibilities.map((resp, idx) => (
                      <div key={resp.title} className="exec-resp-card">
                        <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                          0{idx + 1}
                        </span>
                        <h3 style={{ fontSize: '1.05rem', margin: '0.35rem 0 0.4rem' }}>
                          {resp.title}
                        </h3>
                        <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.58 }}>
                          {resp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              )}

              {leader.backgroundItems?.length > 0 && (
                <article className="exec-block">
                  <span className="eyebrow">Institutional Affiliations &amp; Background</span>
                  <h2 className="display-md" style={{ marginBottom: '1.1rem' }}>
                    Organisations &amp; Leadership Roles
                  </h2>
                  <div className="exec-affiliations-list">
                    {leader.backgroundItems.map((bg) => (
                      <div key={bg.organisation + bg.role} className="exec-affiliation-row">
                        <div className="exec-affiliation-icon" aria-hidden="true">
                          <Building2 size={17} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--neom-ink)', fontSize: '1rem' }}>
                            {bg.organisation}
                          </div>
                          <div className="mono-label" style={{ color: 'var(--neom-brass-text)', margin: '0.18rem 0 0.35rem' }}>
                            {bg.role}
                          </div>
                          <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.58 }}>
                            {bg.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )}
            </div>

            <aside className="exec-dossier-sidebar">
              <div className="exec-facts-card">
                <span className="mono-label" style={{ color: 'var(--neom-brass-text)', marginBottom: '0.75rem', display: 'block' }}>
                  Executive Profile Summary
                </span>
                <dl className="exec-facts-list">
                  <div>
                    <dt>Name</dt>
                    <dd>{leader.name}</dd>
                  </div>
                  <div>
                    <dt>Designation</dt>
                    <dd>{leader.role}</dd>
                  </div>
                  <div>
                    <dt>Organisation</dt>
                    <dd>NEOM Panels Pvt. Ltd.</dd>
                  </div>
                  <div>
                    <dt>Region</dt>
                    <dd>Kerala, India</dd>
                  </div>
                  {leader.phone && (
                    <div>
                      <dt>Direct Contact</dt>
                      <dd><a href={leader.telHref}>{leader.phone}</a></dd>
                    </div>
                  )}
                </dl>

                {expertiseTags.length > 0 && (
                  <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid var(--neom-hairline)' }}>
                    <span className="mono-label" style={{ color: 'var(--neom-brass-text)', display: 'block', marginBottom: '0.65rem' }}>
                      Areas of Focus
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {expertiseTags.map((tag) => (
                        <span key={tag} className="exec-expertise-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {leader.responsibilityList?.length > 0 && (
                  <div style={{ marginTop: '1.25rem', paddingTop: '1.15rem', borderTop: '1px solid var(--neom-hairline)' }}>
                    <span className="mono-label" style={{ color: 'var(--neom-brass-text)', display: 'block', marginBottom: '0.65rem' }}>
                      Defined Mandates
                    </span>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
                      {leader.responsibilityList.map((item) => (
                        <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--neom-ink)' }}>
                          <CheckCircle2 size={15} color="#173d2e" style={{ marginTop: 3, flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div style={{ marginTop: '1.5rem', display: 'grid', gap: '0.6rem' }}>
                  <Link href="/contact" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    Connect with NEOM Panels
                  </Link>
                  {leader.sameAs?.includes('https://istdtrichur.in/team/jibin-n') && (
                    <a
                      href="https://istdtrichur.in/team/jibin-n"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      style={{ width: '100%' }}
                    >
                      <Globe size={14} /> ISTD Trichur Profile
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 03. OTHER MANAGING COMMITTEE MEMBERS */}
      <section className="section section-stone">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Managing Committee</span>
              <h2 className="display-md" style={{ margin: 0 }}>
                Other Leadership Profiles
              </h2>
            </div>
            <Link href="/leadership" className="btn btn-outline btn-sm">
              <ArrowLeft size={15} /> All Committee Members
            </Link>
          </div>

          <div className="grid-3">
            {otherLeaders.map((item) => (
              <Link key={item.slug} href={item.profileHref} className="exec-peer-card">
                <div className="exec-peer-card__avatar">
                  <img src={item.photo} alt={item.photoAlt} width={72} height={72} loading="lazy" />
                </div>
                <div>
                  <span className="mono-label" style={{ color: 'var(--neom-brass-text)', fontSize: '0.66rem' }}>
                    {item.role}
                  </span>
                  <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--neom-ink)', margin: '0.15rem 0' }}>
                    {item.name}
                  </div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--neom-muted)' }}>
                    {item.focus}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
