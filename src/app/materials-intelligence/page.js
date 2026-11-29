import Link from 'next/link';
import { RESEARCH_CATEGORIES, KNOWLEDGE_CATEGORIES } from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import KnowledgeCentreClient from '@/components/KnowledgeCentreClient';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Materials Intelligence | NEOM Panels',
  description:
    'Materials Intelligence is NEOM Panels’ research and knowledge initiative focused on engineered wood, plywood fundamentals, panel construction, manufacturing technologies and industry evolution.',
  path: '/materials-intelligence'
});

export default async function MaterialsIntelligencePage() {
  const posts = await getAllPosts();

  return (
    <main>
      {/* HERO */}
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Materials Intelligence</span>
          </nav>
          <span className="eyebrow">Materials Intelligence &amp; Knowledge Centre</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            UNDERSTANDING MATERIALS. ADVANCING PANEL KNOWLEDGE.
          </h1>
          <p className="lead" style={{ marginBottom: '1rem' }}>
            Materials Intelligence is NEOM Panels&apos; research and knowledge initiative focused on
            engineered wood, plywood, board materials, panel construction, manufacturing
            technologies, applications, industry developments and material evolution.
          </p>
          <p style={{ margin: 0, fontSize: '0.94rem', color: 'rgba(250,248,244,0.74)' }}>
            Built as a useful, research-grounded knowledge platform for professionals, buyers,
            dealers, architects, designers, manufacturers and students of the materials industry.
          </p>
        </div>
      </section>

      {/* 6 RESEARCH CATEGORIES */}
      <section className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Research Pillars</span>
              <h2 className="display-md" style={{ marginBottom: '0.6rem' }}>
                SIX DOMAINS OF PANEL RESEARCH
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Structured around material science, manufacturing discipline and practical
                application clarity—free from unverified claims or promotional exaggeration.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {RESEARCH_CATEGORIES.map((cat) => (
              <div key={cat.index} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.65rem' }}>
                  {cat.index} / RESEARCH DOMAIN
                </span>
                <h3 className="font-serif" style={{ fontSize: '1.4rem', marginBottom: '0.55rem' }}>
                  {cat.title}
                </h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KNOWLEDGE CENTRE ARTICLES */}
      <section id="knowledge-centre" className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Knowledge Centre</span>
              <h2 className="display-md" style={{ marginBottom: '0.6rem' }}>
                PUBLISHED RESEARCH BRIEFS &amp; GUIDES
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                CMS-managed educational content developed progressively across{' '}
                {KNOWLEDGE_CATEGORIES.slice(0, 5).join(', ')} and more.
              </p>
            </div>
          </div>

          <KnowledgeCentreClient posts={posts} />
        </div>
      </section>

      <NewsletterSection sourcePage="/materials-intelligence" />
    </main>
  );
}
