import Link from 'next/link';
import { ArrowLeft, ArrowRight, Linkedin, Phone } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';

export function buildLeaderMetadata(leader) {
  if (!leader) return {};
  return {
    title: leader.metaTitle || `${leader.name} — ${leader.role}`,
    description: leader.metaDescription || leader.overviewBio,
    path: leader.profileHref,
    keywords: leader.keywords || [],
    ogImage: leader.photo,
    ogImageAlt: leader.photoAlt || `${leader.name}, ${leader.role} of NEOM Panels`
  };
}

export default function ExecutiveProfileTemplate({ leader }) {
  if (!leader) return null;

  const otherLeaders = LEADERSHIP_PROFILES.filter((p) => p.slug !== leader.slug);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about#leadership">Leadership &amp; Governance</Link>
            <span>/</span>
            <span>{leader.name}</span>
          </nav>

          <div className="grid-split-wide" style={{ alignItems: 'center' }}>
            <div
              style={{
                maxWidth: 320,
                aspectRatio: '4 / 4.4',
                overflow: 'hidden',
                border: '2px solid rgba(199,168,111,0.5)',
                background: 'var(--ivory-100)'
              }}
            >
              <img
                src={leader.photo}
                alt={leader.photoAlt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
              />
            </div>

            <div>
              <span className="eyebrow">{leader.role}</span>
              <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '0.75rem' }}>
                {leader.name}
              </h1>
              <p className="mono-label" style={{ color: 'var(--gold-400)', margin: '0 0 1.25rem' }}>
                {leader.focus}
              </p>
              <p className="lead" style={{ marginBottom: '1.75rem' }}>
                {leader.heroSummary}
              </p>
              <div className="btn-group">
                {leader.linkedin && (
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-sm"
                  >
                    <Linkedin size={15} /> Connect on LinkedIn
                  </a>
                )}
                {leader.phone && leader.telHref && (
                  <a href={leader.telHref} className="btn btn-outline-light btn-sm">
                    <Phone size={15} /> {leader.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-split">
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <span className="eyebrow">Executive Biography</span>
              <h2 className="display-md" style={{ marginBottom: '0.5rem' }}>
                Leadership Focus &amp; Direction
              </h2>
              {leader.biographyParagraphs.map((para, idx) => (
                <p key={idx} style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.78, color: 'var(--charcoal-800)' }}>
                  {para}
                </p>
              ))}

              {leader.backgroundSummary && (
                <div className="arch-card" style={{ backgroundColor: 'var(--ivory-50)', marginTop: '0.75rem' }}>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.45rem' }}>
                    Professional Background
                  </span>
                  <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--charcoal-700)' }}>
                    {leader.backgroundSummary}
                  </p>
                </div>
              )}
            </div>

            <div className="arch-card">
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.75rem' }}>
                Defined Responsibilities
              </span>
              <ul className="check-list" style={{ marginBottom: '1.75rem' }}>
                {(leader.responsibilityList || []).map((item) => (
                  <li key={item}>
                    <span className="check-list-dot" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="btn btn-primary btn-sm">
                Connect with NEOM Panels
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--ivory-200)' }}>
            <Link
              href="/about#leadership"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 600,
                color: 'var(--forest-900)',
                marginBottom: '2rem'
              }}
            >
              <ArrowLeft size={16} /> Back to Leadership &amp; Governance
            </Link>

            <div className="grid-3">
              {otherLeaders.map((item) => (
                <Link key={item.slug} href={item.profileHref} className="arch-card" style={{ padding: '1.35rem' }}>
                  <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.68rem', marginBottom: '0.35rem' }}>
                    {item.role}
                  </span>
                  <strong className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--forest-950)' }}>
                    {item.name}
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--charcoal-600)', marginTop: '0.35rem' }}>
                    {item.focus}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
