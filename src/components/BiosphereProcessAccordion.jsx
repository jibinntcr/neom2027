'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const CRAFT_PANELS = [
  {
    num: '01',
    code: 'STAGE 01 · RESOURCE',
    title: 'Responsible Veneer & Timber Selection',
    desc: 'Agro-forestry and plantation veneer sheets graded for moisture equilibrium, fiber density and defect-free surface integrity before conditioning.',
    metric: '10–12% MC Equilibrium',
    image: '/assets/neom-real/neom-facility-overview.jpg',
    alt: 'NEOM Panels timber conditioning and engineered wood manufacturing facility'
  },
  {
    num: '02',
    code: 'STAGE 02 · ARCHITECTURE',
    title: '0° / 90° Cross-Ply Core Layup',
    desc: 'Alternating perpendicular veneer plies eliminate internal gap voids, neutralize seasonal warp and maximize sheet structural yield.',
    metric: 'Zero-Gap Core Matrix',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    alt: 'Cross-laminated multi-ply veneer core layup and sanded face edge'
  },
  {
    num: '03',
    code: 'STAGE 03 · THERMAL CURE',
    title: 'Multi-Daylight Hydraulic Hot-Pressing',
    desc: 'Controlled platen heat, resin spread rate and specific hydraulic pressure permanently cure cross-ply bonds for long service life.',
    metric: 'Controlled Platen Cure',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    alt: 'Multi-daylight hydraulic hot-press line curing cross-laminated veneer bonds'
  },
  {
    num: '04',
    code: 'STAGE 04 · CALIBRATION',
    title: 'Square Trimming & Calliper Verification',
    desc: 'Four-edge precision trimming with segregated off-cut recovery and ±0.3 mm thickness calibration across commercial & STARWOOD lines.',
    metric: '±0.3 mm Tolerance',
    image: '/assets/neom-real/neom-production-stacks.jpg',
    alt: 'Trimmed multi-ply plywood stacks staged on level skids for calliper inspection'
  },
  {
    num: '05',
    code: 'STAGE 05 · SUPPLY',
    title: 'Protected Staging & Phased Dispatch',
    desc: 'Flat-skid bundle conditioning and moisture-protected vehicle loading aligned to OEM factories, dealers and project schedules.',
    metric: 'Batch-Tracked Supply',
    image: '/assets/neom-real/neom-dispatch-loading.jpg',
    alt: 'Covered warehouse loading bay and dispatch staging at NEOM Panels'
  }
];

export default function BiosphereProcessAccordion() {
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <div className="aq-accordion" role="tablist" aria-label="NEOM 5-Stage Responsible Manufacturing">
      {CRAFT_PANELS.map((panel, idx) => {
        const isActive = idx === activeIdx;
        return (
          <div
            key={panel.num}
            role="tab"
            tabIndex={0}
            aria-selected={isActive}
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
            onClick={() => setActiveIdx(idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveIdx(idx);
              }
            }}
            className={`aq-accordion__panel${isActive ? ' is-active' : ''}`}
          >
            <img
              src={panel.image}
              alt={panel.alt}
              width={960}
              height={720}
              loading="eager"
              fetchPriority="low"
              decoding="async"
              className="aq-accordion__img"
            />
            <div className="aq-accordion__scrim" aria-hidden="true" />

            <div className="aq-accordion__top">
              <span className="aq-accordion__num">{panel.num}</span>
              <span className="aq-accordion__metric">{panel.metric}</span>
            </div>

            <div className="aq-accordion__bottom">
              <span className="aq-accordion__code">{panel.code}</span>
              <h3 className="aq-accordion__title">{panel.title}</h3>
              <p className="aq-accordion__desc">{panel.desc}</p>
              <Link
                href="/about#manufacturing"
                className="aq-accordion__link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Inspect Process</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
