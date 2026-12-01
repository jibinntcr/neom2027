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
  Briefcase,
  MousePointerClick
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
  const nextSector = industries[(activeIdx + 1) % industries.length];
  const relatedProducts = SUITABLE_PRODUCTS_BY_INDUSTRY[active.id] || [];

  const goPrev = () => setActiveIdx((i) => (i - 1 + industries.length) % industries.length);
  const goNext = () => setActiveIdx((i) => (i + 1) % industries.length);

  return (
    <div className="ind-ux-shell">
      {/* LEFT / TOP: Interactive Sector Directory Rail */}
      <aside className="ind-ux-rail">
        <div className="ind-ux-rail__header">
          <span className="ind-ux-rail__prompt">
            <MousePointerClick size={14} aria-hidden="true" />
            <span>Select a sector to view</span>
          </span>

          <div className="ind-ux-rail__pager">
            <span className="ind-ux-rail__count">
              {String(activeIdx + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="ind-ux-rail__step"
              onClick={goPrev}
              aria-label="Previous industry sector"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="ind-ux-rail__step"
              onClick={goNext}
              aria-label="Next industry sector"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="ind-ux-rail__list" role="tablist" aria-label="Browse seven industry sectors">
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
                className={`ind-ux-rail__item${isSelected ? ' is-active' : ''}`}
              >
                <span className="ind-ux-rail__num">{item.index}</span>
                <Icon size={16} className="ind-ux-rail__icon" aria-hidden="true" />
                <span className="ind-ux-rail__label">{item.title}</span>
                <ChevronRight size={16} className="ind-ux-rail__arrow" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </aside>

      {/* RIGHT / BOTTOM: Connected Live Sector Preview Stage */}
      <div className="ind-ux-preview" role="tabpanel" aria-live="polite">
        <div className="ind-ux-preview__media">
          <img
            key={active.image}
            src={active.image}
            alt={active.imageAlt}
            width={960}
            height={540}
            decoding="async"
          />
          <div className="ind-ux-preview__scrim" aria-hidden="true" />
          <div className="ind-ux-preview__media-bar">
            <span className="ind-ux-preview__badge">
              Sector {active.index} · {active.title}
            </span>
            {nextSector && (
              <button
                type="button"
                className="ind-ux-preview__next-pill"
                onClick={goNext}
              >
                <span>Next: {nextSector.title}</span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="ind-ux-preview__body">
          <div className="ind-ux-preview__head">
            <h3 className="ind-ux__title">{active.title}</h3>
            <p className="ind-ux__desc">{active.detail}</p>
          </div>

          <div className="ind-ux-preview__cols">
            <div>
              <div className="ind-ux__subhead">Typical Panel Applications</div>
              <ul className="ind-ux__uses">
                {active.applications.map((use) => (
                  <li key={use}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedProducts.length > 0 && (
              <div className="ind-ux-preview__rec">
                <div className="ind-ux__subhead">Recommended NEOM Panel Lines</div>
                <div className="ind-ux__product-pills">
                  {relatedProducts.map((prod) => (
                    <Link key={prod.href + prod.name} href={prod.href} className="ind-ux__product-pill">
                      {prod.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="ind-ux-preview__footer">
            <div className="btn-group">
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
    </div>
  );
}
