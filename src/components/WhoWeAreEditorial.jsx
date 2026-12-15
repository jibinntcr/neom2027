'use client';

import { useState } from 'react';
import Link from 'next/link';

const DISCIPLINES = [
  {
    id: 'research',
    index: '01',
    label: 'Research',
    summary: 'Core composition, veneer science & bonding systems.',
    image: '/assets/starwoods-brand-showcase.jpg',
    alt: 'Multi-ply wood panel edges and hardwood sample blocks with a brass Vernier calliper',
    caption: 'Material selection — face veneer, cross-laminated edge & calliper verification.',
    deepLinkLabel: 'Materials Intelligence',
    deepLinkHref: '/materials-intelligence'
  },
  {
    id: 'engineering',
    index: '02',
    label: 'Engineering',
    summary: 'Application-led panel architecture & calibration.',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    alt: 'Calibrated multi-daylight hot press machinery inside the NEOM manufacturing facility',
    caption: 'Production calibration — thermal pressing, thickness tolerance & core stability.',
    deepLinkLabel: 'Manufacturing Standards',
    deepLinkHref: '/about#manufacturing'
  },
  {
    id: 'supply',
    index: '03',
    label: 'Supply',
    summary: 'Own & partner production with phased commercial delivery.',
    image: '/assets/neom-real/neom-dispatch-loading.jpg',
    alt: 'NEOM Panels warehouse dispatch bay coordinating stacked engineered wood panels for delivery',
    caption: 'Supply coordination — own & partner production with phased commercial dispatch.',
    deepLinkLabel: 'Trade Partnerships',
    deepLinkHref: '/partnerships'
  }
];

export default function WhoWeAreEditorial() {
  const [activeId, setActiveId] = useState(DISCIPLINES[0].id);
  const active = DISCIPLINES.find((item) => item.id === activeId) || DISCIPLINES[0];

  return (
    <section
      id="philosophy"
      className="section band-biosphere who-editorial"
      aria-labelledby="philosophy-heading"
    >
      <div className="container">
        <div className="aq-fig-rule aq-fig-rule--dark">
          <span className="aq-fig-rule__code">FIG. 01 — MATERIAL STEWARDSHIP &amp; PANEL SCIENCE</span>
          <span className="aq-fig-rule__line" aria-hidden="true" />
          <span className="aq-fig-rule__tag">DISCIPLINE 01–03</span>
        </div>

        {/* Asymmetric Biosphere Editorial Masthead */}
        <div className="who-masthead">
          <div className="who-masthead__title">
            <h2 id="philosophy-heading" className="aq-disp-h2">
              <span className="aq-disp-h2__white">TODAY ONLY THE SURFACE IS SEEN.</span>
              <span className="aq-disp-h2__mint">NEOM ENGINEERS EVERY LAYER WITHIN.</span>
            </h2>
          </div>

          <div className="who-masthead__lead">
            <p className="lead who-lead-copy">
              NEOM Panels Pvt. Ltd. is an India-origin engineered wood panel company built around
              responsible timber yield, calibrated multi-ply science and long-term sustainable
              manufacturing partnerships.
            </p>
          </div>
        </div>

        {/* Architectural Living Dossier */}
        <div className="who-dossier">
          {/* Left: Museum-Grade Framed Photograph Stage */}
          <figure className="who-plate" aria-live="polite">
            <div className="who-plate__frame">
              {DISCIPLINES.map((item) => {
                const isCurrent = item.id === active.id;
                return (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.alt}
                    width={1408}
                    height={968}
                    loading="eager"
                    decoding="async"
                    className={`who-plate__img${isCurrent ? ' is-active' : ''}`}
                    aria-hidden={!isCurrent}
                  />
                );
              })}

              <div className="who-plate__scrim" aria-hidden="true" />

              <div className="who-plate__meta-top">
                <span className="who-plate__tag">
                  PLATE {active.index} / 03 &middot; {active.label.toUpperCase()}
                </span>
              </div>

              <figcaption className="who-plate__caption">
                <span className="who-plate__caption-text">{active.caption}</span>
                <Link href={active.deepLinkHref} className="who-plate__deep-link">
                  <span>{active.deepLinkLabel}</span>

                </Link>
              </figcaption>
            </div>
          </figure>

          {/* Right: Narrative + Interactive Discipline Ledger + Clear Routes */}
          <div className="who-narrative">
            <p className="who-body-copy">
              From commercial plywood and hardwood panels to packing grade solutions and
              specialized engineered panel development, our work connects material research and
              production realities with the exacting demands of workshops, architects and
              industrial procurement teams.
            </p>

            <div className="who-ledger" role="tablist" aria-label="Core company disciplines">
              <div className="who-ledger__header">
                <span className="mono-label">Three Core Disciplines</span>
                <span className="who-ledger__hint">Select to inspect</span>
              </div>

              {DISCIPLINES.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`who-ledger__row${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className="who-ledger__num">{item.index}</span>
                    <span className="who-ledger__content">
                      <span className="who-ledger__title">{item.label}</span>
                      <span className="who-ledger__desc">{item.summary}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="who-actions">
              <Link href="/about" className="btn btn-mint who-actions__primary">
                About NEOM Panels
              </Link>
              <Link href="/responsibility" className="who-actions__secondary">
                Sustainability &amp; Responsibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
