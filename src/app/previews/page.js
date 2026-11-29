import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import TemplatePreviewsClient from '@/components/TemplatePreviewsClient';

export const metadata = buildPageMetadata({
  absoluteTitle: 'Design Concept Previews | NEOM Panels',
  description:
    'Interactive desktop and mobile comparison of three distinct NEOM Panels website templates: Industrial Editorial (default), Materials Catalogue, and Manufacturing to Dispatch.',
  path: '/previews'
});

export default function PreviewsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <nav className="breadcrumb-bar" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Design Concept Previews</span>
          </nav>
          <span className="eyebrow">Three Template Concepts · Desktop &amp; Mobile</span>
          <h1 className="display-lg" style={{ color: 'var(--white)', marginBottom: '1rem' }}>
            EXPLORE THREE DISTINCT TEMPLATE DIRECTIONS.
          </h1>
          <p className="lead" style={{ margin: 0 }}>
            Compare <strong>Industrial Editorial</strong> (selected default),{' '}
            <strong>Materials Catalogue</strong>, and <strong>Manufacturing to Dispatch</strong>{' '}
            across Homepage and Product Page views on both desktop and mobile viewports—using the
            exact same approved NEOM Panels content and the updated{' '}
            <em>&ldquo;Engineered for Excellence&rdquo;</em> lockup.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <TemplatePreviewsClient />
        </div>
      </section>
    </main>
  );
}
