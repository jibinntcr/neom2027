'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const PORTFOLIO_ITEMS = [
  {
    code: '01',
    group: 'marine-interior',
    isNew: true,
    badge: 'IS 710 – BWP · NEW',
    tag: 'MARINE GRADE PLYWOOD',
    name: 'ZEN WOOD ULTRA – Marine Plywood',
    desc: 'IS 710 – BWP waterproof marine-grade plywood engineered for modular kitchens, wet-zone wardrobes, marine joinery and premium furniture.',
    features: ['IS 710 – BWP', 'Strong PF Bond', 'Moisture Proof'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    alt: 'ZEN WOOD ULTRA IS 710 BWP Premium Marine Grade Plywood sheets and water-beading sample block',
    href: '/products/zen-wood-ultra-marine-plywood',
    enquireHref: '/contact?category=Product+Enquiry&product=ZEN+WOOD+ULTRA+Marine+Grade+Plywood+(IS+710+BWP)'
  },
  {
    code: '02',
    group: 'boards',
    isNew: true,
    badge: 'PRE-LAM BOARD · NEW',
    tag: 'DECORATIVE ENGINEERED BOARD',
    name: 'NEOM – Pre-Laminated Particle Board',
    desc: 'Factory-applied smooth decorative laminate board with uniform calibrated surface for wardrobes, modular kitchens, cabinets and office furniture.',
    features: ['Factory Laminate', 'Easy CNC & Sawing', 'Cost-Effective'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    alt: 'NEOM Pre-Laminated Particle Board sheets in walnut and oak finishes in modular studio',
    href: '/products/pre-laminated-particle-board',
    enquireHref: '/contact?category=Product+Enquiry&product=NEOM+Pre-Laminated+Particle+Board'
  },
  {
    code: '03',
    group: 'construction',
    isNew: true,
    badge: '12 / 16 / 18 MM · NEW',
    tag: 'CONCRETE FORMWORK · PF COATED',
    name: 'NEOM – Film Face Shuttering Plywood',
    desc: 'High-strength densified plywood with protective Phenolic Film (PF) coating for slab, beam, column and wall concrete formwork cycles.',
    features: ['Phenolic Film (PF)', '12 / 16 / 18 mm', 'Repeated Pour Use'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    alt: 'NEOM Film Face Shuttering Plywood stacks with glossy dark Phenolic Film PF coating',
    href: '/products/film-face-shuttering-plywood',
    enquireHref: '/contact?category=Project+Supply&product=NEOM+Film+Face+Shuttering+Plywood+(12mm+%2F+16mm+%2F+18mm)'
  },
  {
    code: '04',
    group: 'marine-interior',
    isNew: false,
    badge: '04',
    tag: 'INTERIOR & CABINETRY',
    name: 'Commercial Plywood',
    desc: 'Rotary-sanded face veneer with balanced 6-ply cross-laminated core for clean modular cabinetry and interior joinery.',
    features: ['Balanced 6-Ply', 'Sanded Face', 'Flat Carcasses'],
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    alt: 'Commercial plywood sanded top face veneer and balanced multi-ply exposed edge',
    href: '/products/commercial-plywood',
    enquireHref: '/contact?category=Product+Enquiry&product=Commercial+Plywood'
  },
  {
    code: '05',
    group: 'marine-interior',
    isNew: false,
    badge: '05',
    tag: 'STRUCTURAL JOINERY',
    name: 'Hardwood Panels',
    desc: 'High-density 7-ply hardwood construction engineered for heavy load spans, architectural millwork and superior screw holding.',
    features: ['Dense Hardwood', 'High Screw Grip', 'Heavy Spans'],
    image: '/assets/neom-brand/face-edge-hardwood.jpg',
    alt: 'Dense hardwood multi-ply cross-laminated wood panel block showing tight core layers',
    href: '/products/hardwood-panels',
    enquireHref: '/contact?category=Product+Enquiry&product=Hardwood+Panels'
  },
  {
    code: '06',
    group: 'construction',
    isNew: false,
    badge: '06',
    tag: 'INDUSTRIAL TRANSIT',
    name: 'NEOM Packing Grade Plywood',
    desc: 'High-impact 5-ply industrial sheets built for heavy export crates, machinery enclosures, pneumatic nailing and skid bases.',
    features: ['Impact Resistant', 'Strong Nail Grip', 'Export Crates'],
    image: '/assets/neom-brand/face-edge-packing.jpg',
    alt: 'NEOM Packing Grade Plywood multi-ply sheets beside an assembled wooden packing crate',
    href: '/products/neom-packing-grade-plywood',
    enquireHref: '/contact?category=Product+Enquiry&product=NEOM+Packing+Grade+Plywood'
  }
];

const FILTERS = [
  { id: 'all', label: 'All Panel Lines (6)' },
  { id: 'new', label: 'New Additions (3)' },
  { id: 'marine-interior', label: 'Marine & Interior Plywood' },
  { id: 'boards', label: 'Pre-Laminated Boards' },
  { id: 'construction', label: 'Shuttering & Packaging' }
];

export default function HomePortfolioShowcase() {
  const [filter, setFilter] = useState('all');

  const visible = PORTFOLIO_ITEMS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'new') return item.isNew;
    return item.group === filter;
  });

  return (
    <div className="aq-portfolio-showcase">
      <div className="aq-portfolio-filters" role="tablist" aria-label="Filter engineered wood portfolio">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`aq-portfolio-pill${active ? ' is-active' : ''}${f.id === 'new' ? ' is-highlight' : ''}`}
            >
              {f.id === 'new' && <Sparkles size={13} aria-hidden="true" />}
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      <div className="aq-portfolio-3col">
        {visible.map((card) => (
          <article
            key={card.code}
            className={`aq-prod-tile aq-paper-card${card.isNew ? ' aq-prod-tile--new' : ''}`}
          >
            <Link href={card.href} className="aq-prod-tile__media">
              <img
                src={card.image}
                alt={card.alt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
              <span className={`aq-plate-tag${card.isNew ? ' aq-plate-tag--new' : ''}`}>
                {card.badge}
              </span>
            </Link>

            <div className="aq-prod-tile__body">
              <span className="aq-prod-tile__tag">{card.tag}</span>
              <h3 className="aq-prod-tile__title">
                <Link href={card.href}>{card.name}</Link>
              </h3>
              <p className="aq-prod-tile__desc">{card.desc}</p>

              <div className="aq-prod-tile__chips">
                {card.features.map((feat) => (
                  <span key={feat}>{feat}</span>
                ))}
              </div>

              <div className="aq-prod-tile__actions">
                <Link href={card.href} className="aq-line-btn" style={{ fontSize: '0.78rem' }}>
                  <span>View Specifications</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                <Link href={card.enquireHref} className="gallery-plate-enquire">
                  Enquire
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
