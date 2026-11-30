import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllPosts } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import KnowledgeCentreClient from '@/components/KnowledgeCentreClient';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Blog, Insights & Company Updates | NEOM Panels',
  description:
    'Read engineered wood perspectives, buyer checklists, application stories and company updates from NEOM Panels Pvt. Ltd.',
  path: '/blog'
});

export default async function BlogPage() {
  const posts = await getAllPosts({ includeDrafts: false });
  const leadPost = posts[0] || null;

  return (
    <main>
      <section className="page-hero page-hero--paper">
        <div className="container">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-color-ink)', fontWeight: 600 }}>Blog &amp; Updates</span>
          </nav>

          <div className="grid-split" style={{ alignItems: 'end' }}>
            <div>
              <span className="eyebrow">Company News &amp; Buyer Perspectives</span>
              <h1 className="display-xl" style={{ marginBottom: '0.75rem' }}>
                Panel insights, industry updates and practical buyer notes.
              </h1>
              <p className="lead" style={{ margin: 0 }}>
                Editorial articles and updates managed through the NEOM Panels CMS. Looking for
                structured technical reference tables? Visit{' '}
                <Link href="/materials-intelligence" className="text-link">
                  Materials Intelligence
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {leadPost && (
        <section className="section section-white section-border-bottom">
          <div className="container">
            <span className="eyebrow">Lead Dispatch</span>
            <article className="arch-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="grid-2" style={{ gap: 0, alignItems: 'stretch' }}>
                <Link
                  href={`/blog/${leadPost.slug}`}
                  style={{ minHeight: 280, background: 'var(--neom-color-ivory-muted)' }}
                >
                  <img
                    src={leadPost.coverImage}
                    alt={leadPost.coverImageAlt || leadPost.title}
                    width={960}
                    height={600}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Link>
                <div
                  style={{
                    padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 6 }}>
                    {leadPost.category} · {leadPost.readingTime}
                  </span>
                  <h2 style={{ fontSize: '1.65rem', marginBottom: '0.65rem' }}>
                    <Link href={`/blog/${leadPost.slug}`}>{leadPost.title}</Link>
                  </h2>
                  <p className="body-muted" style={{ marginBottom: '1.35rem' }}>
                    {leadPost.summary}
                  </p>
                  <div>
                    <Link href={`/blog/${leadPost.slug}`} className="btn btn-primary btn-sm">
                      Read Article <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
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
