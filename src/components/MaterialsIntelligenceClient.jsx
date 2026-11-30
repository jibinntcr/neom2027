'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, AlertCircle, ChevronDown, BookOpen } from 'lucide-react';

const USE_CASE_GUIDES = [
  {
    id: 'wardrobes',
    tabLabel: 'Wardrobes & Dry Furniture',
    tag: 'Interior Dry Zones · MR / Commercial Grade',
    headline: 'Commercial Plywood & STARWOOD SELECT',
    summary:
      'For bedroom wardrobes, study tables, TV consoles, bookshelves and dry living-room furniture, Commercial Plywood (commonly known as MR or Moisture Resistant grade) delivers smooth laminate bonding and dependable everyday strength without over-spending on marine cores.',
    image: '/assets/neom-edu/mi-interior-application.jpg',
    imageAlt: 'Modern wooden wardrobe cabinetry and fluted timber wall panelling in a sunlit home interior',
    whyItWorks: [
      'Balanced multi-ply layers resist seasonal warping on tall wardrobe shutters',
      'Sanded top face veneer bonds cleanly with decorative laminates and veneers',
      'Consistent screw-holding strength for hinges, channels and modular hardware'
    ],
    thicknesses: '18 mm–19 mm (carcass & shutters) · 12 mm (drawers) · 6 mm–8 mm (back panels)',
    avoidNote: 'Avoid standard MR grade directly beneath kitchen sinks, wet bathroom vanities or outdoor facades.',
    primaryLink: { label: 'Explore Commercial Plywood', href: '/products/commercial-plywood' },
    secondaryLink: { label: 'Compare STARWOOD Tiers', href: '/products#starwood' }
  },
  {
    id: 'kitchens',
    tabLabel: 'Kitchens & Heavy Joinery',
    tag: 'High-Density & Humid Zones · Hardwood & Premium Tiers',
    headline: 'Hardwood Panels & STARWOOD SIGNATURE / SUPREME',
    summary:
      'Modular kitchens, utility cabinets, heavy doors and high-traffic commercial interiors face steam, heat and daily hinge load. Dense hardwood-core panels with higher moisture-resistant bonding keep shutters aligned and hardware tight over years of use.',
    image: '/assets/neom-brand/face-edge-hardwood.jpg',
    imageAlt: 'Dense hardwood panel block beside a crisp cross-laminated multi-ply edge sample',
    whyItWorks: [
      'Higher timber density improves load-bearing rigidity across wide cabinet spans',
      'Tighter core composition minimizes voids where kitchen hinges and screws bite',
      'Engineered for superior dimensional stability in warm, humid Indian climates'
    ],
    thicknesses: '18 mm–19 mm (base & wall cabinets) · 12 mm (heavy drawers)',
    avoidNote: 'Confirm exact wet-zone bonding specification (BWR / BWP) with your contractor before kitchen sink installation.',
    primaryLink: { label: 'Explore Hardwood Panels', href: '/products/hardwood-panels' },
    secondaryLink: { label: 'Request Specification Advice', href: '/contact?category=Project+Supply' }
  },
  {
    id: 'modular',
    tabLabel: 'Modular & CNC Cabinetry',
    tag: 'Factory Precision · Uniform Calibration',
    headline: 'Calibrated Commercial & Hardwood Panels',
    summary:
      'Modern modular furniture factories rely on CNC routers, edge-banding machines and automated presses. Even a 1 mm thickness variation causes uneven laminate bubbles or misaligned joints—making calibrated thickness and void-free cores essential.',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    imageAlt: 'Calibrated commercial plywood stack showing uniform sheet thickness and smooth sanded top veneer',
    whyItWorks: [
      'Uniform sheet-to-sheet thickness prevents edge-band gaps and laminate telegraphing',
      'Cleanly composed inner plies reduce tear-out during high-speed CNC cutting',
      'Batch consistency across repeat production orders for OEM furniture workshops'
    ],
    thicknesses: '18 mm (standard modular carcass) · 16 mm · 12 mm · 9 mm',
    avoidNote: 'Do not mix uncalibrated local sheets with calibrated factory stock on the same CNC job.',
    primaryLink: { label: 'View Modular Furniture Solutions', href: '/industries#modular-furniture' },
    secondaryLink: { label: 'Discuss OEM / Bulk Supply', href: '/contact?category=Project+Supply' }
  },
  {
    id: 'packaging',
    tabLabel: 'Crates & Export Packing',
    tag: 'Industrial Transit · Impact & Nail Holding',
    headline: 'NEOM Packing Grade Plywood',
    summary:
      'Industrial machinery, automotive components and export freight require cost-effective structural protection rather than decorative face veneers. Packing grade plywood is purpose-built for wooden crates, boxes, pallets and transit skids.',
    image: '/assets/neom-brand/face-edge-packing.jpg',
    imageAlt: 'NEOM Packing Grade Plywood multi-ply sheets beside an assembled wooden shipping crate',
    whyItWorks: [
      'Reliable nail and staple retention for fast crate assembly on packing floors',
      'Practical impact resistance for road freight, warehousing and container loading',
      'Economical strength-to-cost ratio tailored for industrial packaging units'
    ],
    thicknesses: '6 mm · 8 mm · 9 mm · 12 mm · 18 mm (heavy machinery bases)',
    avoidNote: 'Packing grade plywood is engineered strictly for crates and transit—never use it for home wardrobes or interior furniture.',
    primaryLink: { label: 'Explore Packing Grade Plywood', href: '/products/neom-packing-grade-plywood' },
    secondaryLink: { label: 'Packing Grade Enquiry', href: '/contact?category=Product+Enquiry&product=NEOM+Packing+Grade+Plywood' }
  }
];

function getGuideVisual(post) {
  if (post.coverImage) return post.coverImage;
  const hay = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  if (hay.includes('packing') || hay.includes('crate')) return '/assets/neom-brand/face-edge-packing.jpg';
  if (hay.includes('hardwood')) return '/assets/neom-brand/face-edge-hardwood.jpg';
  if (hay.includes('starwood')) return '/assets/starwoods-brand-showcase.jpg';
  return '/assets/neom-brand/face-edge-commercial.jpg';
}

export function UseCaseVisualMatcher() {
  const [activeId, setActiveId] = useState(USE_CASE_GUIDES[0].id);
  const current = USE_CASE_GUIDES.find((g) => g.id === activeId) || USE_CASE_GUIDES[0];

  return (
    <div className="mi-matcher">
      <div className="mi-matcher__tabs" role="tablist" aria-label="Select your project or room">
        {USE_CASE_GUIDES.map((item, idx) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              className={`mi-matcher__tab${isSelected ? ' is-active' : ''}`}
            >
              <span className="mi-matcher__tab-num">0{idx + 1}</span>
              <span className="mi-matcher__tab-label">{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="mi-matcher__panel" role="tabpanel">
        <div className="mi-matcher__media">
          <img
            src={current.image}
            alt={current.imageAlt}
            width={960}
            height={640}
            loading="lazy"
          />
          <span className="mi-matcher__badge">{current.tag}</span>
        </div>

        <div className="mi-matcher__body">
          <span className="mono-label" style={{ color: 'var(--neom-brass-text)', display: 'block', marginBottom: '0.4rem' }}>
            Recommended Material Match
          </span>
          <h3 className="display-md" style={{ marginBottom: '0.75rem' }}>
            {current.headline}
          </h3>
          <p className="body-muted" style={{ margin: '0 0 1.25rem' }}>
            {current.summary}
          </p>

          <ul className="mi-check-list">
            {current.whyItWorks.map((pt) => (
              <li key={pt}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mi-matcher__facts">
            <div>
              <span className="mono-label" style={{ display: 'block', marginBottom: '0.2rem' }}>
                Common Thicknesses
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--neom-ink)', fontWeight: 500 }}>
                {current.thicknesses}
              </span>
            </div>
            <div className="mi-matcher__caution">
              <AlertCircle size={15} aria-hidden="true" />
              <span>{current.avoidNote}</span>
            </div>
          </div>

          <div className="btn-group" style={{ marginTop: '1.5rem' }}>
            <Link href={current.primaryLink.href} className="btn btn-primary btn-sm">
              {current.primaryLink.label}
              <ArrowRight size={14} />
            </Link>
            <Link href={current.secondaryLink.href} className="btn btn-outline btn-sm">
              {current.secondaryLink.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VisualGuideLibrary({ posts = [] }) {
  const categories = ['All Guides', ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))];
  const [selectedCat, setSelectedCat] = useState('All Guides');

  const filtered =
    selectedCat === 'All Guides' ? posts : posts.filter((p) => p.category === selectedCat);

  return (
    <div>
      {categories.length > 2 && (
        <div className="mi-filter-row" role="group" aria-label="Filter technical guides by topic">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`mi-filter-pill${selectedCat === cat ? ' is-active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="mi-guide-grid">
        {filtered.map((post) => (
          <article key={post.slug} className="mi-guide-card">
            <Link href={`/materials-intelligence/${post.slug}`} className="mi-guide-card__img">
              <img
                src={getGuideVisual(post)}
                alt={post.coverImageAlt || post.title}
                width={800}
                height={500}
                loading="lazy"
              />
            </Link>

            <div className="mi-guide-card__body">
              <div className="mi-guide-card__meta">
                <span className="mono-label" style={{ color: 'var(--neom-forest)' }}>
                  {post.category}
                </span>
                <span className="mono-label">{post.readingTime}</span>
              </div>

              <h3 className="mi-guide-card__title">
                <Link href={`/materials-intelligence/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="mi-guide-card__summary">{post.summary}</p>

              <div className="mi-guide-card__footer">
                <Link href={`/materials-intelligence/${post.slug}`} className="text-link">
                  <BookOpen size={14} aria-hidden="true" />
                  Read Guide
                  <ArrowRight size={14} />
                </Link>
                {post.relatedProduct && (
                  <Link href={post.relatedProduct.href} className="mi-product-tag">
                    {post.relatedProduct.label} ↗
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function LaymanFaqAccordion({ faqs = [] }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="mi-faq-list">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.question} className={`mi-faq-item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="mi-faq-trigger"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <ChevronDown size={18} className="mi-faq-chevron" aria-hidden="true" />
            </button>
            {isOpen && (
              <div className="mi-faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
