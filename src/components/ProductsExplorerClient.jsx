'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { PRODUCT_CATALOG, getProductWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';
import SampleDatasheetModal from '@/components/SampleDatasheetModal';

const CONSISTENT_CROPS = {
  'zen-wood-ultra-marine-plywood': '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
  'pre-laminated-particle-board': '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
  'film-face-shuttering-plywood': '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
  'commercial-plywood': '/assets/neom-brand/face-edge-commercial.jpg',
  'hardwood-panels': '/assets/neom-brand/face-edge-hardwood.jpg',
  'neom-packing-grade-plywood': '/assets/neom-brand/face-edge-packing.jpg',
  'engineered-panel-development': '/assets/neom-real/neom-production-stacks.jpg'
};

export default function ProductsExplorerClient() {
  const [products, setProducts] = useState(PRODUCT_CATALOG);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sampleModalProduct, setSampleModalProduct] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && Array.isArray(d.products) && d.products.length > 0) {
          setProducts(d.products);
        }
      })
      .catch(() => {});
  }, []);

  // Only offer filters backed by real product data
  const categories = useMemo(() => {
    const distinct = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    return ['All', ...distinct];
  }, [products]);

  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}
      >
        <div
          className="mapp-filter-strip"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
          role="tablist"
          aria-label="Filter panel catalogue by category"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`chip-filter${activeCategory === cat ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'All' ? `All Categories (${products.length})` : cat}
            </button>
          ))}
        </div>

        <span className="mapp-hide-mobile" style={{ fontSize: '0.85rem', color: 'var(--neom-color-text-secondary)' }}>
          Showing {visibleProducts.length} of {products.length} panel offerings
        </span>
      </div>

      <div className="grid-2">
        {visibleProducts.map((product, idx) => {
          const slug = product.slug || product.id;
          const imgSrc = CONSISTENT_CROPS[product.id] || product.image;
          return (
            <article key={product.id} id={product.id} className="media-card">
              <Link href={`/products/${slug}`} className="media-card-img">
                <img
                  src={imgSrc}
                  alt={product.imageAlt}
                  width={960}
                  height={720}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                {product.badgeLabel && (
                  <span className="aq-plate-tag">{product.badgeLabel}</span>
                )}
              </Link>

              <div className="media-card-body">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '0.55rem'
                  }}
                >
                  <span className="mono-label">{product.brand}</span>
                  <span
                    className={`status-badge ${
                      product.status === 'Available' ? 'status-available' : 'status-development'
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>
                  <Link href={`/products/${slug}`}>{product.name}</Link>
                </h3>

                <p
                  style={{
                    fontSize: '0.94rem',
                    fontWeight: 600,
                    color: 'var(--neom-color-forest)',
                    margin: '0 0 0.55rem'
                  }}
                >
                  {product.shortDesc}
                </p>

                <p className="body-muted mapp-hide-mobile" style={{ margin: '0 0 1.15rem' }}>
                  {product.description}
                </p>

                {product.specs && (
                  <div
                    className="mapp-compact-specbox"
                    style={{
                      background: 'var(--neom-color-paper)',
                      border: '1px solid var(--neom-color-rule-subtle)',
                      borderRadius: 8,
                      padding: '0.8rem 0.95rem',
                      marginBottom: '1.15rem',
                      fontSize: '0.85rem',
                      display: 'grid',
                      gap: '0.28rem'
                    }}
                  >
                    <div>
                      <strong>Grade:</strong> {product.specs.grade}
                    </div>
                    <div className="mapp-hide-mobile" style={{ color: 'var(--neom-color-text-secondary)' }}>
                      <strong>Construction:</strong> {product.specs.construction}
                    </div>
                    {product.id === 'film-face-shuttering-plywood' && (
                      <div style={{ color: 'var(--neom-color-forest)', fontWeight: 600 }}>
                        <strong>Thicknesses:</strong> {product.specs.thickness} &middot; {product.specs.dimensions}
                      </div>
                    )}
                  </div>
                )}

                {Array.isArray(product.keyFeatures) && product.keyFeatures.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.1rem' }}>
                    {product.keyFeatures.map((feat) => (
                      <span
                        key={feat}
                        style={{
                          padding: '0.24rem 0.62rem',
                          borderRadius: 999,
                          background: 'rgba(12, 70, 59, 0.08)',
                          border: '1px solid rgba(12, 70, 59, 0.18)',
                          color: 'var(--neom-ink)',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  className="mapp-hide-mobile"
                  style={{
                    borderTop: '1px solid var(--neom-color-rule-subtle)',
                    paddingTop: '0.9rem',
                    marginBottom: '1.25rem'
                  }}
                >
                  <span className="mono-label" style={{ display: 'block', marginBottom: '0.45rem' }}>
                    Suitable Applications
                  </span>
                  <ul
                    className="check-list"
                    style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))' }}
                  >
                    {(product.applications || []).slice(0, 6).map((app) => (
                      <li key={app} style={{ fontSize: '0.86rem' }}>
                        <span className="check-list-dot" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="btn-group" style={{ marginTop: 'auto' }}>
                  <Link href={`/products/${slug}`} className="btn btn-primary btn-sm">
                    View Specifications
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSampleModalProduct(product.name)}
                    className="btn btn-outline btn-sm"
                  >
                    <FileText size={14} />
                    Datasheet / Sample
                  </button>
                  <a
                    href={getProductWhatsAppHref(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire on WhatsApp about ${product.name}`}
                    title={`WhatsApp about ${product.name}`}
                    className="social-icon-btn social-icon-btn--wa-solid"
                  >
                    <WhatsAppIcon size={17} />
                  </a>
                  <Link
                    href={`/contact?${product.enquiryParams}`}
                    className="text-link"
                    style={{ marginLeft: '0.25rem', fontSize: '0.88rem' }}
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {sampleModalProduct && (
        <SampleDatasheetModal
          productTitle={sampleModalProduct}
          onClose={() => setSampleModalProduct(null)}
        />
      )}
    </>
  );
}
