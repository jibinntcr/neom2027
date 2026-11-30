'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const APPLICATION_GROUPS = [
  {
    groupLabel: 'Procurement & Industrial Transit',
    ids: ['project-supply', 'industrial-packaging']
  },
  {
    groupLabel: 'Furniture & Interior Fabrication',
    ids: ['furniture-manufacturing', 'modular-furniture', 'interior-design']
  },
  {
    groupLabel: 'Building & Institutional Fit-Outs',
    ids: ['construction-building', 'commercial-institutional']
  }
];

const SUITABLE_PRODUCTS_BY_INDUSTRY = {
  'project-supply': [
    { name: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { name: 'STARWOOD Tiers', href: '/products#starwood' },
    { name: 'NEOM Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' }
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
  const byId = Object.fromEntries(industries.map((ind) => [ind.id, ind]));
  const [activeId, setActiveId] = useState('furniture-manufacturing');
  const active = byId[activeId] || industries[0];

  if (!active) return null;

  const relatedProducts = SUITABLE_PRODUCTS_BY_INDUSTRY[active.id] || [];

  return (
    <div className="application-browser">
      {/* Left: Grouped Direct-Link Index (Procurement & Packaging prioritized at top) */}
      <div>
        {APPLICATION_GROUPS.map((group) => (
          <div key={group.groupLabel} className="application-group-block">
            <div
              className="mono-label"
              style={{
                marginBottom: '0.5rem',
                color: 'var(--neom-color-forest)',
                fontWeight: 700
              }}
            >
              {group.groupLabel}
            </div>

            {group.ids.map((id) => {
              const item = byId[id];
              if (!item) return null;
              const isSelected = active.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`application-index-row${isSelected ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveId(item.id)}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <Link
                      href={`/industries#${item.id}`}
                      onFocus={() => setActiveId(item.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'baseline',
                        gap: '0.55rem',
                        fontWeight: 600,
                        fontSize: '1.02rem',
                        color: 'var(--neom-color-ink)'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: 'var(--neom-color-text-secondary)',
                          fontVariantNumeric: 'tabular-nums'
                        }}
                      >
                        {item.index}
                      </span>
                      <span>{item.title}</span>
                    </Link>
                    <p
                      style={{
                        margin: '0.2rem 0 0',
                        fontSize: '0.86rem',
                        color: 'var(--neom-color-text-secondary)',
                        lineHeight: 1.45
                      }}
                    >
                      {item.shortDesc}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isSelected}
                      aria-label={`Preview ${item.title}`}
                      className="chip-filter"
                      style={{ minHeight: 36, padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                    >
                      {isSelected ? 'Viewing' : 'Preview'}
                    </button>
                    <Link
                      href={`/industries#${item.id}`}
                      aria-label={`Go to ${item.title} section on Industries page`}
                      className="btn btn-outline btn-sm"
                      style={{ minHeight: 36, padding: '0.3rem 0.65rem' }}
                    >
                      Open <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Right: Live Application Preview Card */}
      <aside
        className="arch-card sticky-col"
        style={{ padding: 0, overflow: 'hidden' }}
        aria-live="polite"
      >
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 10',
            backgroundColor: 'var(--neom-color-ivory-muted)',
            borderBottom: '1px solid var(--neom-color-rule-graphite)'
          }}
        >
          <img
            key={active.image}
            src={active.image}
            alt={active.imageAlt}
            width={800}
            height={500}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <span
            style={{
              position: 'absolute',
              left: 12,
              bottom: 12,
              backgroundColor: 'rgba(11, 33, 25, 0.88)',
              color: 'var(--neom-color-paper)',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              padding: '0.25rem 0.55rem',
              borderRadius: 2
            }}
          >
            Application Example · {active.title}
          </span>
        </div>

        <div style={{ padding: '1.35rem 1.5rem 1.5rem' }}>
          <div className="mono-label" style={{ color: 'var(--neom-color-forest)', marginBottom: 4 }}>
            Sector {active.index} · Application Context
          </div>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>{active.title}</h3>
          <p className="body-muted" style={{ margin: '0 0 1rem' }}>
            {active.detail}
          </p>

          <ul className="check-list" style={{ marginBottom: '1.15rem' }}>
            {active.applications.map((use) => (
              <li key={use} style={{ fontSize: '0.88rem' }}>
                <span className="check-list-dot" />
                <span>{use}</span>
              </li>
            ))}
          </ul>

          {relatedProducts.length > 0 && (
            <div
              style={{
                borderTop: '1px solid var(--neom-color-rule-subtle)',
                paddingTop: '0.85rem',
                marginBottom: '1.15rem'
              }}
            >
              <span
                className="mono-label"
                style={{ display: 'block', marginBottom: '0.45rem', fontSize: '0.7rem' }}
              >
                Relevant Panel Lines
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {relatedProducts.map((prod) => (
                  <Link
                    key={prod.href + prod.name}
                    href={prod.href}
                    className="mobile-subchip"
                    style={{ minHeight: 32, fontSize: '0.8rem', background: 'var(--neom-color-paper)' }}
                  >
                    {prod.name} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="btn-group">
            <Link href={`/industries#${active.id}`} className="btn btn-primary btn-sm">
              View {active.title}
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
      </aside>
    </div>
  );
}
