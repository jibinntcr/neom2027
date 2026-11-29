'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, PhoneCall, X, FileText, PackageCheck } from 'lucide-react';
import { PRODUCT_CATALOG, getWhatsAppHref } from '@/lib/neom-data';
import SampleDatasheetModal from '@/components/SampleDatasheetModal';

const CATEGORIES = [
  'All Solutions',
  'Commercial Plywood',
  'Hardwood Panels',
  'Packing Grade Plywood',
  'Engineered Panel Solutions'
];

export default function ProductsExplorerClient() {
  const [products, setProducts] = useState(PRODUCT_CATALOG);
  const [activeCategory, setActiveCategory] = useState('All Solutions');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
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

  const visibleProducts =
    activeCategory === 'All Solutions'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const openProductDrawer = (product) => {
    setActiveGalleryIdx(0);
    setSelectedProduct(product);
  };

  const getProductGallery = (product) => {
    if (!product) return [];
    return [
      { label: 'Primary View', src: product.image, alt: product.imageAlt },
      {
        label: 'Edge Profile & Layers',
        src: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
        alt: 'Precision multi-ply veneer layers and edge profile'
      },
      {
        label: 'Production & Pressing',
        src: '/assets/neom-real/neom-hot-press-machinery.jpg',
        alt: 'Hydraulic hot-pressing production line'
      }
    ];
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '2rem'
        }}
        role="tablist"
        aria-label="Filter panel solutions by category"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`chip-filter${activeCategory === cat ? ' active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ gap: '1.75rem' }}>
        {visibleProducts.map((product) => (
          <article key={product.id} id={product.id} className="media-card">
            <div className="media-card-img">
              <img src={product.image} alt={product.imageAlt} />
            </div>

            <div className="media-card-body">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  marginBottom: '0.65rem'
                }}
              >
                <span className="mono-label" style={{ color: 'var(--gold-600)' }}>
                  {product.brand}
                </span>
                <span
                  className={`status-badge ${
                    product.status === 'Available' ? 'status-available' : 'status-development'
                  }`}
                >
                  {product.status}
                </span>
              </div>

              <h3 className="font-serif" style={{ fontSize: '1.55rem', marginBottom: '0.4rem' }}>
                {product.name}
              </h3>
              <p
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--forest-900)',
                  margin: '0 0 0.65rem'
                }}
              >
                {product.shortDesc}
              </p>
              <p className="body-muted" style={{ margin: '0 0 1.2rem' }}>
                {product.description}
              </p>

              <div
                style={{
                  borderTop: '1px solid var(--ivory-200)',
                  paddingTop: '0.95rem',
                  marginBottom: '1.25rem'
                }}
              >
                <span
                  className="mono-label"
                  style={{ color: 'var(--gold-600)', display: 'block', marginBottom: '0.5rem' }}
                >
                  Potential Applications
                </span>
                <ul
                  className="check-list"
                  style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))' }}
                >
                  {product.applications.slice(0, 6).map((app) => (
                    <li key={app} style={{ fontSize: '0.83rem' }}>
                      <span className="check-list-dot" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="btn-group" style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => openProductDrawer(product)}
                  className="btn btn-primary btn-sm"
                >
                  <FileText size={14} />
                  Specifications
                </button>
                <button
                  type="button"
                  onClick={() => setSampleModalProduct(product.name)}
                  className="btn btn-outline btn-sm"
                >
                  <PackageCheck size={14} />
                  Sample / Datasheet
                </button>
                <Link
                  href={`/contact?${product.enquiryParams}`}
                  className="btn-ghost"
                  style={{ marginLeft: '0.25rem' }}
                >
                  Enquire <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Product Specification Detail Drawer */}
      {selectedProduct && (
        <div
          className="product-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProduct.name} technical overview`}
          onClick={() => setSelectedProduct(null)}
        >
          <div className="product-modal-drawer" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1.25rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--ivory-200)'
              }}
            >
              <div>
                <span className="mono-label" style={{ color: 'var(--gold-600)', display: 'block', marginBottom: 4 }}>
                  {selectedProduct.category} · {selectedProduct.brand}
                </span>
                <h2 className="font-serif" style={{ fontSize: '1.75rem', margin: 0 }}>
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close specification panel"
                style={{
                  background: 'var(--white)',
                  border: '1px solid var(--ivory-300)',
                  width: 36,
                  height: 36,
                  borderRadius: 4,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <span
                className={`status-badge ${
                  selectedProduct.status === 'Available' ? 'status-available' : 'status-development'
                }`}
              >
                Status: {selectedProduct.status}
              </span>
            </div>

            {(() => {
              const views = getProductGallery(selectedProduct);
              const current = views[activeGalleryIdx] || views[0];
              return (
                <div style={{ marginBottom: '1.35rem' }}>
                  <div
                    style={{
                      aspectRatio: '16 / 10',
                      overflow: 'hidden',
                      border: '1px solid var(--ivory-200)',
                      borderRadius: 4,
                      backgroundColor: 'var(--white)',
                      marginBottom: '0.55rem'
                    }}
                  >
                    <img
                      src={current.src}
                      alt={current.alt}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.45rem' }}>
                    {views.map((v, idx) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        className={`chip-filter${activeGalleryIdx === idx ? ' active' : ''}`}
                        style={{ justifyContent: 'center', fontSize: '0.75rem', padding: '0.42rem 0.5rem' }}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            <p className="body-muted" style={{ marginBottom: '1.35rem' }}>
              {selectedProduct.description}
            </p>

            <h3 className="heading-sm" style={{ marginBottom: '0.65rem', color: 'var(--forest-950)' }}>
              Structured Specification Profile
            </h3>
            <table className="spec-table" style={{ marginBottom: '1.35rem' }}>
              <tbody>
                <tr>
                  <th style={{ width: '36%' }}>Construction</th>
                  <td>{selectedProduct.specs.construction}</td>
                </tr>
                <tr>
                  <th>Grade</th>
                  <td>{selectedProduct.specs.grade}</td>
                </tr>
                <tr>
                  <th>Thickness</th>
                  <td>{selectedProduct.specs.thickness}</td>
                </tr>
                <tr>
                  <th>Dimensions</th>
                  <td>{selectedProduct.specs.dimensions}</td>
                </tr>
                <tr>
                  <th>Material / Wood Species</th>
                  <td>{selectedProduct.specs.woodSpecies}</td>
                </tr>
                <tr>
                  <th>Face &amp; Back</th>
                  <td>{selectedProduct.specs.faceBack}</td>
                </tr>
                <tr>
                  <th>Core Composition</th>
                  <td>{selectedProduct.specs.coreComposition}</td>
                </tr>
                <tr>
                  <th>Bonding Classification</th>
                  <td>{selectedProduct.specs.bonding}</td>
                </tr>
              </tbody>
            </table>

            <div className="btn-group">
              <Link
                href={`/contact?${selectedProduct.enquiryParams}`}
                className="btn btn-primary btn-sm"
                onClick={() => setSelectedProduct(null)}
              >
                Request Quote
                <ArrowRight size={14} />
              </Link>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  const name = selectedProduct.name;
                  setSelectedProduct(null);
                  setSampleModalProduct(name);
                }}
              >
                <PackageCheck size={14} />
                Request Sample / Datasheet
              </button>
              <a
                href={getWhatsAppHref(selectedProduct.whatsappType)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                <PhoneCall size={14} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {sampleModalProduct && (
        <SampleDatasheetModal
          productTitle={sampleModalProduct}
          onClose={() => setSampleModalProduct(null)}
        />
      )}
    </>
  );
}
