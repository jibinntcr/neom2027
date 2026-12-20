'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Layers, Leaf, Sparkles } from 'lucide-react';
import { COMPANY_INFO, STARWOOD_TIERS } from '@/lib/neom-data';

const TICKER_ITEMS = [
  'ZEN WOOD ULTRA · IS 710 – BWP MARINE PLYWOOD',
  'NEOM PRE-LAMINATED PARTICLE BOARD',
  'NEOM FILM FACE SHUTTERING PLYWOOD (12 / 16 / 18 MM)',
  'STARWOOD · SELECT · SIGNATURE · SUPREME',
  'COMMERCIAL & DENSE HARDWOOD PANELS',
  'NEOM PACKING GRADE PLYWOOD',
  '0° / 90° CROSS-LAMINATED MULTI-PLY CONSTRUCTION',
  'RESPONSIBLE TIMBER STEWARDSHIP · SDG 12 · 9 · 15'
];

export default function ModernBentoHighlights() {
  const [tierIdx, setTierIdx] = useState(2); // Default to SUPREME
  const activeTier = STARWOOD_TIERS[tierIdx] || STARWOOD_TIERS[0];

  return (
    <>
      {/* Modern Smooth Specification Marquee Ticker */}
      <div className="aq-marquee" aria-label="NEOM Panels engineering highlights">
        <div className="aq-marquee__track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="aq-marquee__item">
              <span className="aq-marquee__dot" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Airy Modern 3-Card Interactive Bento Section */}
      <section className="section band-biosphere aq-bento-section" aria-labelledby="bento-heading">
        <div className="container">
          <div className="aq-fig-rule aq-fig-rule--dark">
            <span className="aq-fig-rule__code">01 — ENGINEERED MATERIAL ECOSYSTEM</span>
            <span className="aq-fig-rule__line" aria-hidden="true" />
            <span className="aq-fig-rule__tag">PANEL ENGINEERING</span>
          </div>

          <div className="aq-bento-grid">
            {/* Tile 1: Visual Story Hero Bento (Spans 2 rows on left) */}
            <article className="aq-bento-card aq-bento-card--story">
              <img
                src="/assets/starwoods-brand-showcase.jpg"
                alt="Engineered multi-ply wood swatches and brass calliper verification"
                width={1080}
                height={760}
                loading="lazy"
                decoding="async"
                className="aq-bento-card__bg"
              />
              <div className="aq-bento-card__scrim" aria-hidden="true" />

              <div className="aq-bento-card__top">
                <span className="aq-bento-pill">
                  <Layers size={13} aria-hidden="true" />
                  <span>Material Science &amp; Manufacturing</span>
                </span>
                <span className="aq-bento-kpi">7 Panel Lines · 7 Sectors</span>
              </div>

              <div className="aq-bento-card__bottom">
                <h2 id="bento-heading" className="aq-disp-h2" style={{ marginBottom: '0.65rem' }}>
                  <span className="aq-disp-h2__white">Beyond Surfaces.</span>
                  <span className="aq-disp-h2__mint">Engineered in Every Ply.</span>
                </h2>
                <p className="aq-bento-card__copy">
                  We unite veneer research, calibrated hot-pressing and honest grade specification
                  for OEM furniture makers, architects and industrial supply chains.
                </p>
                <div className="aq-bento-card__actions">
                  <Link href="/about" className="btn btn-mint btn-sm">
                    <span>Inside NEOM Panels</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                  <Link href="/about#manufacturing" className="aq-line-btn aq-line-btn--light">
                    <span>6 Capabilities</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Tile 2: Interactive STARWOOD Live Tier Switcher */}
            <article className="aq-bento-card aq-bento-card--starwood">
              <div className="aq-bento-card__head-row">
                <span className="aq-bento-pill aq-bento-pill--mint">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>Interactive Brand Tiers</span>
                </span>
                <span className="aq-bento-logo-chip">
                  <img
                    src={COMPANY_INFO.starwoodLogo}
                    alt="STARWOOD"
                    width={96}
                    height={28}
                    decoding="async"
                  />
                </span>
              </div>

              <div className="aq-tier-tabs" role="tablist" aria-label="STARWOOD tiers">
                {STARWOOD_TIERS.map((t, i) => {
                  const shortName = t.tier.replace('STARWOOD ', '');
                  const active = i === tierIdx;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTierIdx(i)}
                      className={`aq-tier-tab${active ? ' is-active' : ''}`}
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>

              <div className="aq-tier-preview" aria-live="polite">
                <span className="aq-micro-mint">{activeTier.subtitle}</span>
                <h3 className="aq-tier-preview__title">{activeTier.tier}</h3>
                <p className="aq-tier-preview__desc">{activeTier.positioning}</p>
              </div>

              <Link href="/products#starwood" className="aq-line-btn aq-line-btn--light">
                <span>Compare STARWOOD Tiers</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>

            {/* Tile 3: Dedicated Sustainability & 5-Stage Craft Gateway */}
            <article className="aq-bento-card aq-bento-card--sust">
              <div className="aq-bento-card__head-row">
                <span className="aq-bento-pill">
                  <Leaf size={13} aria-hidden="true" />
                  <span>Sustainability &amp; Craft</span>
                </span>
                <span className="aq-bento-sdg">SDG 12 · 9 · 15</span>
              </div>

              <div>
                <h3 className="aq-bento-sust__title">
                  The Engineering Behind Every Panel
                </h3>
                <p className="aq-bento-sust__desc">
                  Explore our responsible timber yield framework, hydraulic pressing stages and
                  calibrated quality checks.
                </p>
              </div>

              <div className="aq-bento-sust__metrics">
                <div>
                  <strong>Conditioned</strong>
                  <span>Veneer Plies</span>
                </div>
                <div>
                  <strong>Calibrated</strong>
                  <span>Flatness</span>
                </div>
                <div>
                  <strong>5-Stage</strong>
                  <span>Process QC</span>
                </div>
              </div>

              <Link href="/sustainability" className="aq-line-btn aq-line-btn--light">
                <span>Explore Sustainability &amp; Craft</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
