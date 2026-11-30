'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { PRODUCT_CATALOG } from '@/lib/neom-data';
import SampleDatasheetModal from '@/components/SampleDatasheetModal';

const CONSISTENT_CROPS = {
  'commercial-plywood': '/assets/neom-brand/face-edge-commercial.jpg',
  'hardwood-panels': '/assets/neom-brand/face-edge-hardwood.jpg',
  'neom-packing-grade-plywood': '/assets/neom-brand/face-edge-packing.jpg'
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

        <span style={{ fontSize: '0.85rem', color: 'var(--neom-color-text-secondary)' }}>
          Showing {visibleProducts.length} of {products.length} panel offerings
        </span>
      </div>

      <div className="grid-2">
        {visibleProducts.map((product) => {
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
                  loading="lazy"
                />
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

                <p className="body-muted" style={{ margin: '0 0 1.15rem' }}>
                  {product.description}
                </p>

                {product.specs && (
                  <div
                    style={{
                      background: 'var(--neom-color-paper)',
                      border: '1px solid var(--neom-color-rule-subtle)',
                      borderRadius: 3,
                      padding: '0.75rem 0.9rem',
                      marginBottom: '1.15rem',
                      fontSize: '0.86rem'
                    }}
                  >
                    <div>
                      <strong>Construction:</strong> {product.specs.construction}
                    </div>
                    <div style={{ marginTop: 4, color: 'var(--neom-color-text-secondary)' }}>
                      <strong>Grade:</strong> {product.specs.grade}
                    </div>
                  </div>
                )}

                <div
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
                    Inspect Face, Edge &amp; Specs
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSampleModalProduct(product.name)}
                    className="btn btn-outline btn-sm"
                  >
                    <FileText size={14} />
                    Datasheet / Sample
                  </button>
                  <Link
                    href={`/contact?${product.enquiryParams}`}
                    className="text-link"
                    style={{ marginLeft: '0.25rem', fontSize: '0.88rem' }}
                  >
                    Enquire <ArrowUpRight size={13} />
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
