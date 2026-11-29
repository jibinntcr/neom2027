import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import KnowledgeCentreClient from '@/components/KnowledgeCentreClient';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Blog, Insights & Company News | NEOM Panels',
  description:
    'Read engineered wood articles, commercial plywood buyer guides, material comparisons and company updates from NEOM Panels Pvt. Ltd.',
  path: '/blog'
});

export default async function BlogPage() {
  const posts = await getAllPosts({ includeDrafts: false });
  const leadPost = posts[0] || null;

  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Blog &amp; Insights</span>
          </nav>
          <span className="eyebrow">Editorial Blog &amp; Technical Guides</span>
          <h1 className="display-xl" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            PANEL INSIGHTS, RESEARCH &amp; COMPANY UPDATES.
          </h1>
          <p className="lead" style={{ margin: 0 }}>
            Practical articles for architects, furniture manufacturers, trade dealers and project
            procurement teams—published through the NEOM Panels CMS.
          </p>
        </div>
      </section>

      {leadPost && (
        <section className="section section-white section-border-bottom">
          <div className="container">
            <span className="eyebrow">Featured Article</span>
            <Link
              href={`/blog/${leadPost.slug}`}
              className="arch-card"
              style={{ padding: 0, overflow: 'hidden' }}
            >
              <div className="grid-2" style={{ gap: 0, alignItems: 'stretch' }}>
                <div style={{ minHeight: 280, background: 'var(--ivory-100)' }}>
                  <img
                    src={leadPost.coverImage}
                    alt={leadPost.coverImageAlt || leadPost.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div
                  style={{
                    padding: 'clamp(1.75rem, 3.5vw, 3rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: 8 }}>
                    {leadPost.category} &middot; {leadPost.readingTime}
                  </span>
                  <h2 className="font-serif" style={{ fontSize: '1.85rem', marginBottom: '0.75rem' }}>
                    {leadPost.title}
                  </h2>
                  <p className="body-muted" style={{ marginBottom: '1.5rem' }}>
                    {leadPost.summary}
                  </p>
                  <span className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
                    Read Full Article <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="section section-ivory">
        <div className="container">
          <KnowledgeCentreClient posts={posts} baseHref="/blog" />
        </div>
      </section>

      <NewsletterSection sourcePage="/blog" />
    </main>
  );
}
