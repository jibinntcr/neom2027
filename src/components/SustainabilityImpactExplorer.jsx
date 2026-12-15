'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Leaf, Layers, Gauge, Recycle, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const IMPACT_MODULES = [
  {
    id: 'veneer-yield',
    code: '01',
    tag: 'RESOURCE STEWARDSHIP',
    icon: Leaf,
    title: 'Agro-Forestry & Plantation Veneer Yield',
    headline: 'High structural output from rotary-peeled plantation timber.',
    metric: '10–12%',
    metricLabel: 'Conditioned Moisture Equilibrium',
    summary:
      'Rotary veneer peeling converts cylindrical plantation and agro-forestry logs into continuous structural sheets with significantly less kerf waste than solid-sawn lumber.',
    points: [
      'Controlled kiln & air conditioning stabilizes veneer moisture prior to layup',
      'Core veneers graded by density so every usable fiber sheet is matched to the right grade',
      'Reduces reliance on slow-growth solid timber for interior cabinetry and joinery'
    ],
    image: '/assets/neom-real/neom-facility-overview.jpg',
    imageAlt: 'NEOM Panels conditioned veneer inventory and manufacturing hall'
  },
  {
    id: 'longevity',
    code: '02',
    tag: 'SERVICE LIFECYCLE',
    icon: Layers,
    title: '0° / 90° Cross-Laminated Longevity',
    headline: 'Longer furniture lifecycles mean fewer replacement cycles.',
    metric: '0° / 90°',
    metricLabel: 'Balanced Perpendicular Core Architecture',
    summary:
      'Premature panel warping, core voids and screw pull-out are the biggest sources of interior joinery waste. Balanced cross-ply engineering keeps cabinetry structurally sound for decades.',
    points: [
      'Alternating grain orientation neutralizes seasonal humidity expansion',
      'Zero-gap core composition prevents hinge and fastener failure in heavy doors',
      'Application-matched grades (Commercial, Hardwood, STARWOOD) prevent mis-specification'
    ],
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    imageAlt: 'Cross-laminated multi-ply wood core edge and sanded face veneer'
  },
  {
    id: 'calibration',
    code: '03',
    tag: 'PRECISION EFFICIENCY',
    icon: Gauge,
    title: '±0.3 mm Thickness Calibration',
    headline: 'Eliminating workshop planing dust & laminate rejects.',
    metric: '±0.3 mm',
    metricLabel: 'Calibrated Sheet Tolerance (Flagship Lines)',
    summary:
      'Uniform platen pressure and wide-belt calibration allow OEM modular factories and carpenters to press laminates and route CNC grooves directly without corrective thickness planing.',
    points: [
      'Cuts on-site sanding waste and rejected high-gloss laminate sheets',
      'Improves CNC nesting yield across full 8 × 4 ft sheets',
      'Consistent glue-line cure prevents delamination in humid Indian climates'
    ],
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    imageAlt: 'Multi-daylight hydraulic hot press curing calibrated NEOM panels'
  },
  {
    id: 'circularity',
    code: '04',
    tag: 'FACTORY CIRCULARITY',
    icon: Recycle,
    title: 'Edge-Trim Segregation & Clean Handling',
    headline: 'Structured off-cut streams across trimming & dispatch.',
    metric: '4-EDGE',
    metricLabel: 'Segregated Square-Trim Recovery',
    summary:
      'Four-side dimensioning produces clean timber off-cuts and sander dust streams that are segregated on the shop floor rather than discarded as mixed waste.',
    points: [
      'Segregated edge-trim recovery across sizing and conditioning bays',
      'Flat-skid protective strapping minimizes transit corner damage and sheet loss',
      'Honest batch documentation distinguishes in-house vs. vetted partner production'
    ],
    image: '/assets/neom-real/neom-production-stacks.jpg',
    imageAlt: 'Square-trimmed plywood bundles staged cleanly on flat warehouse skids'
  }
];

export default function SustainabilityImpactExplorer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = IMPACT_MODULES[activeIdx];

  return (
    <div className="aq-impact-explorer">
      {/* Modern Interactive Pill/Bento Selector Tabs */}
      <div className="aq-impact-tabs" role="tablist" aria-label="Sustainability stewardship pillars">
        {IMPACT_MODULES.map((mod, idx) => {
          const Icon = mod.icon;
          const isSelected = idx === activeIdx;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIdx(idx)}
              className={`aq-impact-tab${isSelected ? ' is-active' : ''}`}
            >
              <span className="aq-impact-tab__top">
                <span className="aq-impact-tab__code">{mod.code}</span>
                <span className="aq-impact-tab__icon">
                  <Icon size={15} aria-hidden="true" />
                </span>
              </span>
              <span className="aq-impact-tab__title">{mod.title}</span>
              <span className="aq-impact-tab__tag">{mod.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Split Stage */}
      <div className="aq-impact-stage" role="tabpanel" aria-live="polite">
        <div className="aq-impact-stage__media">
          <img
            key={active.image}
            src={active.image}
            alt={active.imageAlt}
            width={960}
            height={640}
            loading="eager"
            decoding="async"
          />
          <div className="aq-impact-stage__scrim" aria-hidden="true" />
          <div className="aq-impact-stage__telemetry">
            <span className="aq-impact-stage__metric">{active.metric}</span>
            <span className="aq-impact-stage__metric-lbl">{active.metricLabel}</span>
          </div>
        </div>

        <div className="aq-impact-stage__body">
          <span className="aq-micro-forest" style={{ marginBottom: '0.45rem' }}>
            PILLAR {active.code} · {active.tag}
          </span>
          <h3 className="aq-poppins-h3" style={{ color: 'var(--neom-ink)', marginBottom: '0.65rem' }}>
            {active.headline}
          </h3>
          <p className="body-muted" style={{ marginBottom: '1.25rem' }}>
            {active.summary}
          </p>

          <ul className="aq-impact-points">
            {active.points.map((pt) => (
              <li key={pt}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="aq-impact-stage__footer">
            <Link href="/materials-intelligence" className="aq-line-btn">
              <span>Explore Technical Specification Guides</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
