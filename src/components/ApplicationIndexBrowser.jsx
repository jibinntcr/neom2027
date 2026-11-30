'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Armchair,
  LayoutGrid,
  Compass,
  Building2,
  Package,
  Landmark,
  Briefcase
} from 'lucide-react';

const SECTOR_ICONS = {
  'furniture-manufacturing': Armchair,
  'modular-furniture': LayoutGrid,
  'interior-design': Compass,
  'construction-building': Building2,
  'industrial-packaging': Package,
  'commercial-institutional': Landmark,
  'project-supply': Briefcase
};

const SUITABLE_PRODUCTS_BY_INDUSTRY = {
  'project-supply': [
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { name: 'STARWOOD Tiers', href: '/products#starwood' },
    { name: 'Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' }
  ],
  'industrial-packaging': [
    { name: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' }
  ],
  'furniture-manufacturing': [
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { name: 'Hardwood Panels', href: '/products/hardwood-panels' },
    { name: 'STARWOOD SELECT & SIGNATURE', href: '/products#starwood' }
  ],
  'modular-furniture': [
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { name: 'STARWOOD SIGNATURE', href: '/products#starwood' }
  ],
  'interior-design': [
    { name: 'Hardwood Panels', href: '/products/hardwood-panels' },
    { name: 'STARWOOD SUPREME', href: '/products#starwood' }
  ],
  'construction-building': [
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { name: 'Hardwood Panels', href: '/products/hardwood-panels' }
  ],
  'commercial-institutional': [
    { name: 'STARWOOD SIGNATURE & SUPREME', href: '/products#starwood' },
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' }
  ]
};

export default function ApplicationIndexBrowser({ industries = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!industries.length) return null;

  const active = industries[activeIdx] || industries[0];
  const relatedProducts = SUITABLE_PRODUCTS_BY_INDUSTRY[active.id] || [];

  const goPrev = () => setActiveIdx((i) => (i - 1 + industries.length) % industries.length);
  const goNext = () => setActiveIdx((i) => (i + 1) % industries.length);

  return (
    <div className="ind-ux">
      {/* 1-Click Visual Sector Selector Pills */}
      <div className="ind-ux__tabs" role="tablist" aria-label="Browse seven industry sectors">
        {industries.map((item, idx) => {
          const Icon = SECTOR_ICONS[item.id] || Building2;
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIdx(idx)}
              className={`ind-ux__tab${isSelected ? ' is-active' : ''}`}
            >
              <Icon size={15} className="ind-ux__tab-icon" aria-hidden="true" />
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Focused Split Showcase Card */}
      <div className="ind-ux__stage" role="tabpanel" aria-live="polite">
        <div className="ind-ux__media">
          <img
            key={active.image}
            src={active.image}
            alt={active.imageAlt}
            width={960}
            height={640}
            loading="lazy"
          />
          <div className="ind-ux__media-top">
            <span className="ind-ux__counter">
              {String(activeIdx + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}
            </span>
          </div>
          <div className="ind-ux__media-nav">
            <button
              type="button"
              className="ind-ux__nav-btn"
              onClick={goPrev}
              aria-label="Previous industry sector"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              className="ind-ux__nav-btn"
              onClick={goNext}
              aria-label="Next industry sector"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        <div className="ind-ux__body">
          <span className="mono-label" style={{ color: 'var(--neom-brass-text)', display: 'block', marginBottom: '0.4rem' }}>
            Sector {active.index} · Industry Application
          </span>
          <h3 className="ind-ux__title">{active.title}</h3>
          <p className="ind-ux__desc">{active.detail}</p>

          <div className="ind-ux__subhead">Typical Panel Applications</div>
          <ul className="ind-ux__uses">
            {active.applications.map((use) => (
              <li key={use}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{use}</span>
              </li>
            ))}
          </ul>

          {relatedProducts.length > 0 && (
            <div className="ind-ux__products">
              <div className="ind-ux__subhead" style={{ marginBottom: '0.55rem' }}>
                Recommended NEOM Panel Lines
              </div>
              <div className="ind-ux__product-pills">
                {relatedProducts.map((prod) => (
                  <Link key={prod.href + prod.name} href={prod.href} className="ind-ux__product-pill">
                    {prod.name} ↗
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <Link href={`/industries#${active.id}`} className="btn btn-primary btn-sm">
              Explore {active.title}
              <ArrowRight size={14} />
            </Link>
            <Link
              href={`/contact?category=Project+Supply&product=${encodeURIComponent(active.title)}`}
              className="btn btn-outline btn-sm"
            >
              Discuss Requirement
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
