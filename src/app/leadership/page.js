import Link from 'next/link';
import { ShieldCheck, Phone } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';
import { GOVERNANCE_PILLARS } from '@/lib/neom-data';
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getLeadershipCollectionJsonLd
} from '@/lib/seo';
import { LinkedInIcon } from '@/components/BrandIcons';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Management & Leadership Committee | NEOM Panels Pvt. Ltd.',
  description:
    'Meet the Management & Leadership Committee guiding NEOM Panels Pvt. Ltd.: Managing Director Jibin N, CEO Muneer K H, CFO Muhamad Raneef T A, and CTO Muhammed Jabir.',
  path: '/leadership',
  keywords: [
    'NEOM Panels leadership',
    'NEOM Panels managing committee',
    'Jibin N Managing Director NEOM Panels',
    'Muneer K H CEO NEOM Panels',
    'Muhamad Raneef T A CFO NEOM Panels',
    'Muhammed Jabir CTO NEOM Panels'
  ]
});

export default function LeadershipPage() {
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Management & Leadership', path: '/leadership' }
  ]);
  const leadershipSchema = getLeadershipCollectionJsonLd(LEADERSHIP_PROFILES);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(leadershipSchema) }}
      />

      {/* 01. EXECUTIVE COMMITTEE HERO */}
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
              <span className="eyebrow">Management &amp; Leadership Committee</span>
              <h1 className="display-xl" style={{ marginBottom: '0.85rem', maxWidth: '18ch' }}>
                Stewarding <em>strategy, craft</em> and commercial execution.
              </h1>
              <p className="lead" style={{ margin: 0 }}>
                NEOM Panels Pvt. Ltd. is guided by an entrepreneurial leadership committee uniting
                corporate strategy, panel manufacturing insight, financial governance and
                technology-enabled operations.
              </p>
            </div>

            <nav className="leader-jump-strip" aria-label="Direct links to executive profiles">
              {LEADERSHIP_PROFILES.map((leader, idx) => (
                <Link key={leader.id} href={leader.profileHref} className="leader-jump-pill">
                  <span className="leader-jump-pill__num">0{idx + 1}</span>
                  <span>
                    <strong>{leader.name}</strong>
                    <small>{leader.role}</small>
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* 02. MANAGING COMMITTEE PORTRAIT DIRECTORY */}
      <section className="section section-linen section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Executive Leadership</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Office bearers &amp; <em>leadership</em> profiles.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Select any executive to open their complete biography, defined responsibilities,
                institutional affiliations and direct contact details.
              </p>
            </div>
          </div>

          <div className="committee-grid">
            {LEADERSHIP_PROFILES.map((leader, idx) => (
              <article key={leader.id} id={leader.id} className="committee-card">
                <Link href={leader.profileHref} className="committee-card__media">
                  <img
                    src={leader.photo}
                    alt={leader.photoAlt}
                    width={640}
                    height={760}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                  />
                  <span className="committee-card__badge">{leader.role}</span>
                </Link>

                <div className="committee-card__body">
                  <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                    0{idx + 1} · {leader.designationFull}
                  </span>
                  <h3 className="committee-card__name">
                    <Link href={leader.profileHref}>{leader.name}</Link>
                  </h3>
                  <p className="committee-card__focus">{leader.focus}</p>
                  <p className="committee-card__bio">{leader.overviewBio}</p>

                  <div className="committee-card__actions">
                    <Link href={leader.profileHref} className="btn btn-primary btn-sm">
                      View Full Profile
                    </Link>

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      {leader.phone && leader.telHref && (
                        <a
                          href={leader.telHref}
                          className="committee-icon-btn"
                          aria-label={`Call ${leader.name}`}
                          title={leader.phone}
                        >
                          <Phone size={15} />
                        </a>
                      )}
                      {leader.linkedin && (
                        <a
                          href={leader.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="committee-icon-btn"
                          aria-label={`${leader.name} on LinkedIn`}
                          title="LinkedIn Profile"
                        >
                          <LinkedInIcon size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03. GOVERNANCE & ACCOUNTABILITY FRAMEWORK */}
      <section className="section section-stone section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Corporate Governance</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Four pillars of <em>disciplined</em> stewardship.
              </h2>
            </div>
            <Link href="/about" className="text-link">
              About NEOM Panels
            </Link>
          </div>

          <div className="grid-2" style={{ gap: '1.35rem' }}>
            {GOVERNANCE_PILLARS.map((pillar, idx) => (
              <article key={pillar.title} className="arch-card" style={{ background: 'var(--neom-white)', borderRadius: 14, padding: '1.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="mono-label" style={{ color: 'var(--neom-brass-text)' }}>
                    0{idx + 1} · Governance Pillar
                  </span>
                  <ShieldCheck size={18} color="#173d2e" />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.45rem' }}>{pillar.title}</h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.92rem' }}>
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
