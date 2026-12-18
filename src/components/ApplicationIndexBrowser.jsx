'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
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

const SHORT_LABELS = {
  'construction-building': 'Construction',
  'furniture-manufacturing': 'Furniture',
  'interior-design': 'Interiors',
  'modular-furniture': 'Modular',
  'industrial-packaging': 'Packaging',
  'commercial-institutional': 'Commercial',
  'project-supply': 'Project Supply'
};

const SUITABLE_PRODUCTS_BY_INDUSTRY = {
  'project-supply': [
    { name: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' },
    { name: 'Film Face Shuttering Plywood', href: '/products/film-face-shuttering-plywood' },
    { name: 'Pre-Laminated Particle Board', href: '/products/pre-laminated-particle-board' },
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' }
  ],
  'industrial-packaging': [
    { name: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' }
  ],
  'furniture-manufacturing': [
    { name: 'Pre-Laminated Particle Board', href: '/products/pre-laminated-particle-board' },
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { name: 'Hardwood Panels', href: '/products/hardwood-panels' },
    { name: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' }
  ],
  'modular-furniture': [
    { name: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' },
    { name: 'Pre-Laminated Particle Board', href: '/products/pre-laminated-particle-board' },
    { name: 'STARWOOD SIGNATURE', href: '/products#starwood' }
  ],
  'interior-design': [
    { name: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' },
    { name: 'Pre-Laminated Particle Board', href: '/products/pre-laminated-particle-board' },
    { name: 'STARWOOD SUPREME', href: '/products#starwood' }
  ],
  'construction-building': [
    { name: 'Film Face Shuttering Plywood', href: '/products/film-face-shuttering-plywood' },
    { name: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' },
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' }
  ],
  'commercial-institutional': [
    { name: 'ZEN WOOD ULTRA (IS 710 BWP)', href: '/products/zen-wood-ultra-marine-plywood' },
    { name: 'Pre-Laminated Particle Board', href: '/products/pre-laminated-particle-board' },
    { name: 'STARWOOD SIGNATURE & SUPREME', href: '/products#starwood' }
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
    <div className="ind-gallery">
      {/* 7-Card Visual Architectural Filmstrip Selector */}
      <div className="ind-strip" role="tablist" aria-label="Select one of seven industry sectors">
        {industries.map((item, idx) => {
          const Icon = SECTOR_ICONS[item.id] || Building2;
          const isSelected = idx === activeIdx;
          const shortTitle = SHORT_LABELS[item.id] || item.title;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIdx(idx)}
              className={`ind-strip__card${isSelected ? ' is-active' : ''}`}
            >
              <span className="ind-strip__thumb" aria-hidden="true">
                <img
                  src={item.image}
                  alt=""
                  width={320}
                  height={200}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                />
                <span className="ind-strip__thumb-scrim" />
                <span className="ind-strip__code">{item.index}</span>
                <span className="ind-strip__icon-badge">
                  <Icon size={13} />
                </span>
              </span>
              <span className="ind-strip__meta">
                <span className="ind-strip__name">{shortTitle}</span>
              </span>
              <span className="ind-strip__bar" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Open Editorial Split Showcase */}
      <div className="ind-stage-v2" role="tabpanel" aria-live="polite">
        <div className="ind-stage-v2__media">
          <img
            key={active.image}
            src={active.image}
            alt={active.imageAlt}
            width={960}
            height={640}
            loading="eager"
            decoding="async"
          />
          <div className="ind-stage-v2__media-scrim" aria-hidden="true" />

          <div className="ind-stage-v2__top">
            <span className="ind-stage-v2__counter">
              {String(activeIdx + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}
            </span>
          </div>

          <div className="ind-stage-v2__nav">
            <button
              type="button"
              className="ind-stage-v2__nav-btn"
              onClick={goPrev}
              aria-label="Previous industry sector"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="ind-stage-v2__nav-btn"
              onClick={goNext}
              aria-label="Next industry sector"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="ind-stage-v2__body">
          <span className="mono-label" style={{ color: 'var(--neom-brass-text)', display: 'block', marginBottom: '0.4rem' }}>
            Sector {active.index} · Industry Application
          </span>
          <h3 className="ind-stage-v2__title">{active.title}</h3>
          <p className="ind-stage-v2__desc">{active.detail}</p>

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
                    {prod.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="btn-group" style={{ marginTop: '1.35rem' }}>
            <Link href={`/industries#${active.id}`} className="btn btn-primary btn-sm">
              Explore {active.title}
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
