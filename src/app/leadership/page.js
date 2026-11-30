import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';
import { GOVERNANCE_PILLARS } from '@/lib/neom-data';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { LinkedInIcon } from '@/components/BrandIcons';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Management & Leadership Team | NEOM Panels Pvt. Ltd.',
  description:
    'Meet the Management and Leadership Team guiding NEOM Panels Pvt. Ltd.—combining corporate strategy, manufacturing expertise, commercial operations and governance discipline.',
  path: '/leadership',
  keywords: [
    'NEOM Panels leadership',
    'NEOM Panels management team',
    'Jibin N Managing Director',
    'Muneer K H CEO',
    'NEOM Panels directors India'
  ]
});

export default function LeadershipPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Management & Leadership', path: '/leadership' }
  ]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* =====================================================================
          01. OBSIDIAN EXECUTIVE HERO
          ===================================================================== */}
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-linen)', fontWeight: 600 }}>
              Management &amp; Leadership
            </span>
          </nav>

          <div className="grid-split" style={{ alignItems: 'end', gap: '2rem' }}>
            <div>
              <span className="eyebrow">Management &amp; Leadership Team</span>
              <h1 className="display-xl" style={{ marginBottom: '0.85rem', maxWidth: '18ch' }}>
                Stewarding <em>strategy, craft</em> and commercial execution.
              </h1>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels Pvt. Ltd. is guided by an entrepreneurial leadership team uniting
                panel manufacturing insight, operational discipline, strategic growth and
                long-term partner trust.
              </p>
            </div>

            <nav className="leader-jump-strip" aria-label="Jump to executive profile">
              {LEADERSHIP_PROFILES.map((leader, idx) => (
                <a key={leader.id} href={`#${leader.id}`} className="leader-jump-pill">
                  <span className="leader-jump-pill__num">0{idx + 1}</span>
                  <span>
                    <strong>{leader.name}</strong>
                    <small>{leader.role}</small>
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. ASYMMETRIC EXECUTIVE MONOGRAPH PROFILES
          ===================================================================== */}
      <section className="section section-linen section-border-bottom">
        <div className="container">
          <div className="leader-monograph-list">
            {LEADERSHIP_PROFILES.map((leader, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={leader.id}
                  id={leader.id}
                  className={`leader-monograph${isReversed ? ' is-reversed' : ''}`}
                >
                  <div className="leader-monograph__portrait">
                    <div className="leader-monograph__frame">
                      <img
                        src={leader.photo}
                        alt={leader.photoAlt}
                        width={640}
                        height={760}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                    <div className="leader-monograph__caption">
                      <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                        0{idx + 1} · Executive Profile
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--neom-muted)' }}>
                        {leader.designationFull}
                      </span>
                    </div>
                  </div>

                  <div className="leader-monograph__content">
                    <span className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                      {leader.role}
                    </span>
                    <h2 className="leader-monograph__name">{leader.name}</h2>
                    <p className="leader-monograph__focus">{leader.focus}</p>

                    <div className="leader-monograph__bio">
                      {leader.biographyParagraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>

                    {Array.isArray(leader.responsibilityList) && leader.responsibilityList.length > 0 && (
                      <div className="leader-monograph__resp">
                        <span className="mono-label" style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--neom-forest)' }}>
                          Key Leadership Responsibilities
                        </span>
                        <ul className="leader-resp-grid">
                          {leader.responsibilityList.map((item) => (
                            <li key={item}>
                              <span className="leader-resp-dot" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {leader.backgroundSummary && (
                      <div className="leader-monograph__bg">
                        <span className="mono-label" style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--neom-brass-text)' }}>
                          Background &amp; Industry Context
                        </span>
                        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--neom-ink)', lineHeight: 1.6 }}>
                          {leader.backgroundSummary}
                        </p>
                      </div>
                    )}

                    <div className="leader-monograph__actions">
                      <Link href={leader.profileHref} className="btn btn-primary btn-sm">
                        Full Executive Profile
                        <ArrowRight size={14} />
                      </Link>
                      {leader.linkedin && (
                        <a
                          href={leader.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="leader-linkedin-btn"
                          aria-label={`${leader.name} on LinkedIn`}
                          title="LinkedIn Profile"
                        >
                          <LinkedInIcon size={16} />
                          <span>LinkedIn</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. GOVERNANCE & ORGANIZATIONAL STEWARDSHIP (OBSIDIAN FOREST)
          ===================================================================== */}
      <section id="governance" className="section section-obsidian">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow eyebrow-light">
                <ShieldCheck size={14} aria-hidden="true" />
                Corporate Governance
              </span>
              <h2 className="display-lg" style={{ color: 'var(--neom-linen)', marginBottom: '0.5rem' }}>
                Principled stewardship across <em>operations</em> and partnerships.
              </h2>
              <p style={{ color: 'rgba(243, 239, 230, 0.72)', margin: 0, maxWidth: '60ch' }}>
                NEOM Panels builds institutional credibility through transparent specification
                practices, disciplined supplier alignment and clear commercial accountability.
              </p>
            </div>
            <Link href="/about" className="btn btn-outline-light btn-sm">
              About NEOM Panels
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="gov-hairline-grid">
            {GOVERNANCE_PILLARS.map((pillar, idx) => (
              <div key={pillar.title} className="gov-hairline-col">
                <span className="mono-label" style={{ color: 'var(--neom-brass-light)', display: 'block', marginBottom: '0.6rem' }}>
                  0{idx + 1} · Pillar
                </span>
                <h3 style={{ fontSize: '1.18rem', color: 'var(--neom-linen)', marginBottom: '0.55rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(243, 239, 230, 0.72)', lineHeight: 1.65 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
