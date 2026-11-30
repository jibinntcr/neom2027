import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { RESEARCH_CATEGORIES } from '@/lib/neom-data';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Materials Intelligence | Technical Panel Guides | NEOM Panels',
  description:
    'Materials Intelligence is NEOM Panels’ technical research and specification library covering commercial plywood grades, engineered wood anatomy, core construction and application alignment.',
  path: '/materials-intelligence'
});

function mapPostToProductLink(post) {
  const hay = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  if (hay.includes('packing') || hay.includes('crate') || hay.includes('packaging')) {
    return { label: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' };
  }
  if (hay.includes('hardwood') || hay.includes('interior')) {
    return { label: 'Hardwood Panels', href: '/products/hardwood-panels' };
  }
  if (hay.includes('starwood')) {
    return { label: 'STARWOOD Tiers', href: '/products#starwood' };
  }
  return { label: 'Commercial Plywood', href: '/products/commercial-plywood' };
}

export default async function MaterialsIntelligencePage() {
  const posts = await getAllPosts({ includeDrafts: false });

  return (
    <main>
      {/* HERO */}
      <section className="page-hero page-hero--paper">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-color-ink)', fontWeight: 600 }}>
              Materials Intelligence
            </span>
          </nav>

          <div className="grid-split" style={{ alignItems: 'end' }}>
            <div>
              <span className="eyebrow">Technical Knowledge &amp; Specification Index</span>
              <h1 className="display-xl" style={{ marginBottom: '0.75rem' }}>
                Understanding materials, core construction and panel behaviour.
              </h1>
              <p className="lead" style={{ margin: 0 }}>
                Materials Intelligence is NEOM Panels&apos; research-grounded library for
                architects, furniture manufacturers, contractors and procurement teams—distinct
                from company news on our{' '}
                <Link href="/blog" className="text-link">
                  Editorial Blog
                </Link>
                .
              </p>
            </div>

            <div className="btn-group">
              <a href="#knowledge-centre" className="btn btn-primary btn-sm">
                Browse Technical Briefs <ArrowRight size={14} />
              </a>
              <Link href="/resources" className="btn btn-outline btn-sm">
                <FileText size={14} />
                Request Datasheets
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STRUCTURED TECHNICAL SPECIFICATION INDEX (DISTINCT FROM BLOG CARD GRID) */}
      <section id="knowledge-centre" className="section section-white section-border-bottom">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Knowledge Centre · Reference Index</span>
              <h2 className="display-lg" style={{ marginBottom: '0.45rem' }}>
                Published technical briefs and selection guides.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Each brief connects material fundamentals with the relevant NEOM panel product and
                enquiry route.
              </p>
            </div>
          </div>

          <div className="spec-table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th style={{ width: '16%' }}>Domain</th>
                  <th style={{ width: '36%' }}>Technical Brief &amp; Summary</th>
                  <th style={{ width: '24%' }}>Related Panel Line</th>
                  <th style={{ width: '10%' }}>Read Time</th>
                  <th style={{ width: '14%' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => {
                  const related = mapPostToProductLink(post);
                  return (
                    <tr key={post.slug}>
                      <td>
                        <span className="mono-label" style={{ color: 'var(--neom-color-forest)' }}>
                          {post.category}
                        </span>
                      </td>
                      <td>
                        <Link
                          href={`/materials-intelligence/${post.slug}`}
                          style={{
                            fontWeight: 600,
                            fontSize: '1.02rem',
                            color: 'var(--neom-color-ink)',
                            display: 'block',
                            marginBottom: 4
                          }}
                        >
                          {post.title}
                        </Link>
                        <span style={{ fontSize: '0.88rem', color: 'var(--neom-color-text-secondary)' }}>
                          {post.summary}
                        </span>
                      </td>
                      <td>
                        <Link href={related.href} className="text-link" style={{ fontSize: '0.88rem' }}>
                          {related.label} →
                        </Link>
                      </td>
                      <td style={{ color: 'var(--neom-color-text-secondary)', whiteSpace: 'nowrap' }}>
                        {post.readingTime}
                      </td>
                      <td>
                        <Link
                          href={`/materials-intelligence/${post.slug}`}
                          className="btn btn-outline btn-sm"
                        >
                          Read Brief
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SIX DOMAINS OF PANEL RESEARCH */}
      <section className="section section-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Research Framework</span>
              <h2 className="display-lg" style={{ marginBottom: '0.5rem' }}>
                Six domains of panel research.
              </h2>
              <p className="body-muted" style={{ margin: 0 }}>
                Organized around composition, construction, manufacturing processes and practical
                application suitability.
              </p>
            </div>
          </div>

          <div className="grid-3">
            {RESEARCH_CATEGORIES.map((cat) => (
              <div key={cat.index} className="arch-card">
                <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.45rem' }}>
                  {cat.index} · Research Domain
                </span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>{cat.title}</h3>
                <p className="body-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection sourcePage="/materials-intelligence" />
    </main>
  );
}
