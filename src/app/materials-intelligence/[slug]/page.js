import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { getAllPosts, getPostBySlug } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'The requested Materials Intelligence article could not be found.',
      path: `/materials-intelligence/${params.slug}`
    });
  }
  return buildPageMetadata({
    absoluteTitle: post.seoTitle || `${post.title} | Materials Intelligence | NEOM Panels`,
    description: post.seoDescription || post.summary,
    path: `/materials-intelligence/${post.slug}`,
    keywords: post.seoKeywords || [],
    ogImage: post.coverImage,
    ogImageAlt: post.coverImageAlt || post.title,
    type: 'article'
  });
}

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (_) {
    return iso;
  }
}

export default async function ArticleDetailPage({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const allPosts = await getAllPosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main>
      {/* ARTICLE HERO */}
      <section className="page-hero">
        <div className="container-narrow">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/materials-intelligence">Materials Intelligence</Link>
            <span>/</span>
            <span>{post.category}</span>
          </nav>

          <span className="eyebrow">{post.category}</span>
          <h1 className="display-lg" style={{ color: 'var(--white)', marginBottom: '1.25rem' }}>
            {post.title}
          </h1>
          <p className="lead" style={{ marginBottom: '1.75rem' }}>
            {post.summary}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              fontSize: '0.84rem',
              color: 'rgba(250,248,244,0.78)'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={14} color="#C7A86F" /> {post.author}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={14} color="#C7A86F" /> Published {formatDate(post.publishedAt)}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={14} color="#C7A86F" /> {post.readingTime}
            </span>
          </div>
        </div>
      </section>

      {/* ARTICLE BODY */}
      <article className="section section-white">
        <div className="container-narrow">
          {post.coverImage && (
            <figure style={{ margin: '0 0 2.5rem' }}>
              <div
                style={{
                  aspectRatio: '16 / 9',
                  overflow: 'hidden',
                  border: '1px solid var(--ivory-200)'
                }}
              >
                <img
                  src={post.coverImage}
                  alt={post.coverImageAlt || post.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              {post.coverImageAlt && (
                <figcaption
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--charcoal-600)',
                    marginTop: '0.6rem',
                    fontStyle: 'italic'
                  }}
                >
                  {post.coverImageAlt}
                </figcaption>
              )}
            </figure>
          )}

          {/* Key Takeaways */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div
              className="arch-card"
              style={{
                backgroundColor: 'var(--ivory-50)',
                borderLeft: '3px solid var(--gold-500)',
                marginBottom: '2.5rem'
              }}
            >
              <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.75rem' }}>
                Key Technical Takeaways
              </span>
              <ul className="check-list">
                {post.keyTakeaways.map((point) => (
                  <li key={point}>
                    <span className="check-list-dot" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sections */}
          <div style={{ display: 'grid', gap: '2rem', marginBottom: '2.5rem' }}>
            {(post.sections || []).map((sec, idx) => (
              <section key={idx}>
                {sec.heading && (
                  <h2 className="font-serif" style={{ fontSize: '1.65rem', marginBottom: '0.75rem' }}>
                    {sec.heading}
                  </h2>
                )}
                <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.8, color: 'var(--charcoal-800)' }}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* Comparison Table (if available) */}
          {post.comparisonTable && post.comparisonTable.headers && (
            <div style={{ marginBottom: '2.5rem', overflowX: 'auto' }}>
              <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Reference Comparison Matrix
              </h2>
              <table className="spec-table">
                <thead>
                  <tr>
                    {post.comparisonTable.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {post.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          style={cIdx === 0 ? { fontWeight: 600, color: 'var(--forest-950)' } : undefined}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Editorial disclaimer & Contact CTA */}
          <div
            className="arch-card"
            style={{
              backgroundColor: 'var(--forest-950)',
              color: 'var(--white)',
              borderColor: 'var(--forest-950)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem'
            }}
          >
            <div style={{ maxWidth: 520 }}>
              <span className="mono-label" style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '0.4rem' }}>
                Have a Specific Panel Requirement?
              </span>
              <p style={{ margin: 0, fontSize: '0.94rem', color: 'rgba(250,248,244,0.82)' }}>
                This article provides general educational guidance. For verified product
                specifications, grades and commercial supply enquiries, connect with our team.
              </p>
            </div>
            <Link href="/contact" className="btn btn-gold btn-sm">
              Contact NEOM Panels
              <ArrowRight size={15} />
            </Link>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link
              href="/materials-intelligence"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 600,
                fontSize: '0.9rem',
                color: 'var(--forest-900)'
              }}
            >
              <ArrowLeft size={16} /> Back to Materials Intelligence
            </Link>
          </div>
        </div>
      </article>

      {/* RELATED ARTICLES */}
      {related.length > 0 && (
        <section className="section section-ivory section-border-top">
          <div className="container">
            <span className="eyebrow">Continue Reading</span>
            <h2 className="display-md" style={{ marginBottom: '2rem' }}>
              RELATED RESEARCH &amp; GUIDES
            </h2>
            <div className="grid-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/materials-intelligence/${item.slug}`}
                  className="arch-card"
                >
                  <span className="mono-label" style={{ color: 'var(--gold-600)', marginBottom: '0.5rem' }}>
                    {item.category} · {item.readingTime}
                  </span>
                  <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection sourcePage={`/materials-intelligence/${post.slug}`} />
    </main>
  );
}
