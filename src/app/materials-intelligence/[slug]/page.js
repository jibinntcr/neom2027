import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, User, FileText } from 'lucide-react';
import { getAllPosts, getPostBySlug } from '@/lib/posts-store';
import { buildPageMetadata } from '@/lib/seo';
import NewsletterSection from '@/components/NewsletterSection';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
      path: `/materials-intelligence/${params.slug}`
    });
  }
  return buildPageMetadata({
    absoluteTitle: post.seoTitle || `${post.title} | NEOM Panels`,
    description: post.seoDescription || post.summary,
    path: `/materials-intelligence/${params.slug}`,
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

function getRelatedProducts(post) {
  const hay = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  if (hay.includes('packing') || hay.includes('crate') || hay.includes('packaging')) {
    return [
      {
        name: 'NEOM Packing Grade Plywood',
        desc: 'Multi-ply industrial packaging plywood for crates, boxes and skids.',
        href: '/products/neom-packing-grade-plywood',
        enquiryHref: '/contact?category=Product+Enquiry&product=NEOM+Packing+Grade+Plywood'
      }
    ];
  }
  if (hay.includes('hardwood')) {
    return [
      {
        name: 'Hardwood Panels',
        desc: 'Dense multi-layer hardwood panel construction for furniture and joinery.',
        href: '/products/hardwood-panels',
        enquiryHref: '/contact?category=Product+Enquiry&product=Hardwood+Panels'
      },
      {
        name: 'STARWOOD SIGNATURE & SUPREME',
        desc: 'Elevated plywood tiers within the STARWOOD brand.',
        href: '/products#starwood',
        enquiryHref: '/contact?category=Product+Enquiry&product=STARWOOD+SIGNATURE'
      }
    ];
  }
  return [
    {
      name: 'Commercial Plywood',
      desc: 'Balanced multi-ply construction for furniture carcasses, cabinetry and interiors.',
      href: '/products/commercial-plywood',
      enquiryHref: '/contact?category=Product+Enquiry&product=Commercial+Plywood'
    },
    {
      name: 'STARWOOD SELECT',
      desc: 'Essential everyday plywood selection within STARWOOD.',
      href: '/products/starwood-select',
      enquiryHref: '/contact?category=Product+Enquiry&product=STARWOOD+SELECT'
    }
  ];
}

export default async function ArticleDetailPage({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const allPosts = await getAllPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const relatedProducts = getRelatedProducts(post);

  return (
    <main>
      {/* CALM PAPER ARTICLE HEADER — OPTIMISED FOR MOBILE & LONG-FORM READING */}
      <section className="page-hero page-hero--paper">
        <div className="container-narrow">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/materials-intelligence">Materials Intelligence</Link>
            <span>/</span>
            <span style={{ color: 'var(--neom-color-ink)', fontWeight: 600 }}>{post.category}</span>
          </nav>

          <span className="eyebrow">{post.category}</span>
          <h1 className="display-xl" style={{ marginBottom: '0.85rem' }}>
            {post.title}
          </h1>
          <p className="lead" style={{ marginBottom: '1.25rem' }}>
            {post.summary}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.15rem',
              fontSize: '0.86rem',
              color: 'var(--neom-color-text-secondary)'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <User size={14} color="#10372B" /> {post.author}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Calendar size={14} color="#10372B" /> {formatDate(post.publishedAt)}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} color="#10372B" /> {post.readingTime}
            </span>
          </div>
        </div>
      </section>

      {/* READABLE 62CH ARTICLE BODY + ACCESSIBLE TABLES + RELATED PRODUCTS */}
      <article className="section section-white section-border-bottom">
        <div className="container-narrow">
          {post.coverImage && (
            <figure className="doc-figure" style={{ marginBottom: '2.25rem' }}>
              <img
                src={post.coverImage}
                alt={post.coverImageAlt || post.title}
                width={960}
                height={540}
                style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover' }}
              />
              {post.coverImageAlt && (
                <figcaption className="doc-figure-caption">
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
                backgroundColor: 'var(--neom-color-paper)',
                borderLeft: '3px solid var(--neom-color-brass-accent)',
                marginBottom: '2.25rem'
              }}
            >
              <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.65rem' }}>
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

          {/* Readable Long-Form Sections (62ch measure, generous line height) */}
          <div style={{ display: 'grid', gap: '1.85rem', marginBottom: '2.5rem', maxWidth: '64ch' }}>
            {(post.sections || []).map((sec, idx) => (
              <section key={idx}>
                {sec.heading && (
                  <h2 style={{ fontSize: '1.45rem', marginBottom: '0.65rem' }}>
                    {sec.heading}
                  </h2>
                )}
                <p style={{ margin: 0, fontSize: '1.04rem', lineHeight: 1.72, color: 'var(--neom-color-ink)' }}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* Accessible Comparison Table */}
          {post.comparisonTable && post.comparisonTable.headers && (
            <div style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                Reference Comparison Matrix
              </h2>
              <div className="spec-table-wrap">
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
                            style={cIdx === 0 ? { fontWeight: 600 } : undefined}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Related Panel Products & Working Document / Datasheet Links */}
          <div
            className="arch-card"
            style={{
              backgroundColor: 'var(--neom-color-paper)',
              marginBottom: '2rem'
            }}
          >
            <span className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: '0.6rem' }}>
              Related NEOM Panel Products &amp; Technical Sheets
            </span>
            <div className="grid-2" style={{ marginBottom: '1rem' }}>
              {relatedProducts.map((prod) => (
                <div
                  key={prod.href}
                  style={{
                    background: 'var(--neom-color-white)',
                    border: '1px solid var(--neom-color-rule-graphite)',
                    padding: '1rem',
                    borderRadius: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.65rem'
                  }}
                >
                  <div>
                    <strong style={{ display: 'block', fontSize: '1rem' }}>{prod.name}</strong>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.86rem', color: 'var(--neom-color-text-secondary)' }}>
                      {prod.desc}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <Link href={prod.href} className="text-link" style={{ fontSize: '0.88rem' }}>
                      Inspect Product →
                    </Link>
                    <Link href={prod.enquiryHref} className="text-link" style={{ fontSize: '0.88rem' }}>
                      Enquire Grade →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--neom-color-rule-graphite)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <span style={{ fontSize: '0.88rem', color: 'var(--neom-color-text-secondary)' }}>
                Need verified batch parameters or a physical sample swatch?
              </span>
              <Link href="/resources" className="btn btn-outline btn-sm">
                <FileText size={14} />
                Request Technical Datasheet / Sample
              </Link>
            </div>
          </div>

          {/* Navigation Back & Next */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
            <Link href="/materials-intelligence" className="btn btn-outline btn-sm">
              <ArrowLeft size={14} />
              All Materials Intelligence Briefs
            </Link>
            <Link href="/contact" className="btn btn-primary btn-sm">
              Discuss Your Application <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="section-sm section-ivory">
          <div className="container-narrow">
            <span className="mono-label" style={{ color: 'var(--neom-color-forest)', display: 'block', marginBottom: '0.85rem' }}>
              Continue Reading
            </span>
            <div className="grid-2">
              {relatedPosts.map((rp) => (
                <Link key={rp.slug} href={`/materials-intelligence/${rp.slug}`} className="arch-card">
                  <span className="mono-label" style={{ marginBottom: 4 }}>{rp.category} · {rp.readingTime}</span>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{rp.title}</h3>
                  <p className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>{rp.summary}</p>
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
