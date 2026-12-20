'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Sparkles,
  Droplets,
  Layers,
  Building2,
  Home,
  Award,
  Leaf,
  BookOpen,
  Users
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon } from '@/components/BrandIcons';

const HERO_QUICK_PANELS = [
  {
    id: 'bwp',
    pill: 'BWP Marine',
    badge: 'IS 710 – BWP · NEW',
    title: 'ZEN WOOD ULTRA Marine Plywood',
    oneLiner: 'Boiling-water-proof strength for kitchens, bathrooms & premium furniture.',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood',
    quoteHref: '/contact?category=Product+Enquiry&product=ZEN+WOOD+ULTRA+Marine+Plywood'
  },
  {
    id: 'prelam',
    pill: 'Pre-Lam',
    badge: 'READY FINISH · NEW',
    title: 'NEOM Pre-Lam Particle Board',
    oneLiner: 'Factory-laminated decorative boards for fast wardrobes & modular offices.',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board',
    quoteHref: '/contact?category=Product+Enquiry&product=NEOM+Pre-Laminated+Particle+Board'
  },
  {
    id: 'shuttering',
    pill: 'Shuttering',
    badge: '12 / 16 / 18 MM · PF FILM',
    title: 'NEOM Film Face Shuttering',
    oneLiner: 'Phenolic-film coated structural formwork for repeatable concrete pours.',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood',
    quoteHref: '/contact?category=Project+Supply&product=NEOM+Film+Face+Shuttering+Plywood'
  },
  {
    id: 'commercial',
    pill: 'Core Ply',
    badge: 'CALIBRATED CORE',
    title: 'Commercial & Hardwood Plywood',
    oneLiner: 'Smooth, balanced interior sheets for home carpentry, beds & cabinetry.',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    href: '/products/commercial-plywood',
    quoteHref: '/contact?category=Product+Enquiry&product=Commercial+Plywood'
  }
];

const STORY_SHORTCUTS = [
  {
    id: 'bwp',
    label: 'Marine BWP',
    href: '/products/zen-wood-ultra-marine-plywood',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    ring: 'mint'
  },
  {
    id: 'prelam',
    label: 'Pre-Lam',
    href: '/products/pre-laminated-particle-board',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    ring: 'mint'
  },
  {
    id: 'shuttering',
    label: 'Shuttering',
    href: '/products/film-face-shuttering-plywood',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    ring: 'timber'
  },
  {
    id: 'starwood',
    label: 'STARWOOD',
    href: '/products#starwood',
    image: '/assets/starwoods-brand-showcase.jpg',
    ring: 'timber'
  },
  {
    id: 'events',
    label: 'Events',
    href: '/gallery',
    image: '/assets/gallery/cuk-2026-felicitation.jpg',
    ring: 'mint'
  },
  {
    id: 'eco',
    label: 'Eco Craft',
    href: '/sustainability',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    ring: 'mint'
  }
];

const SWIPE_PRODUCTS = [
  {
    slug: 'zen-wood-ultra-marine-plywood',
    tag: 'IS 710 – BWP',
    name: 'ZEN WOOD ULTRA',
    sub: 'Premium Marine Grade Plywood',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg'
  },
  {
    slug: 'pre-laminated-particle-board',
    tag: 'DECORATIVE LAMINATE',
    name: 'Pre-Lam Particle Board',
    sub: 'Ready-finish modular furniture board',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg'
  },
  {
    slug: 'film-face-shuttering-plywood',
    tag: '12 · 16 · 18 MM PF',
    name: 'Film Face Shuttering',
    sub: 'High-strength concrete formwork',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg'
  },
  {
    slug: 'commercial-plywood',
    tag: 'INTERIOR CORE',
    name: 'Commercial Plywood',
    sub: 'Calibrated sheets for dry interiors',
    image: '/assets/neom-brand/face-edge-commercial.jpg'
  },
  {
    slug: 'hardwood-panels',
    tag: 'HIGH DENSITY',
    name: 'Hardwood Panels',
    sub: 'Strong screw-holding joinery core',
    image: '/assets/neom-real/neom-hardwood-panels.jpg'
  },
  {
    slug: 'neom-packing-grade-plywood',
    tag: 'CRATES & SKIDS',
    name: 'Packing Grade Plywood',
    sub: 'Export boxes & industrial logistics',
    image: '/assets/neom-brand/face-edge-packing.jpg'
  }
];

const ROOM_MATCHES = [
  {
    id: 'kitchen',
    label: 'Kitchen & Wet',
    Icon: Droplets,
    recName: 'ZEN WOOD ULTRA (IS 710 – BWP)',
    recWhy: '100% boiling-water-proof bond built for sink cabinets, kitchens & coastal humidity.',
    href: '/products/zen-wood-ultra-marine-plywood'
  },
  {
    id: 'wardrobe',
    label: 'Wardrobes',
    Icon: Layers,
    recName: 'Pre-Lam Board & STARWOOD',
    recWhy: 'Smooth factory finish & calibrated thickness for fast modular wardrobes & workstations.',
    href: '/products/pre-laminated-particle-board'
  },
  {
    id: 'construction',
    label: 'Formwork',
    Icon: Building2,
    recName: 'NEOM Film Face Shuttering',
    recWhy: 'Phenolic film coating (12/16/18 mm) for clean slab, beam & column concrete pours.',
    href: '/products/film-face-shuttering-plywood'
  },
  {
    id: 'home',
    label: 'Home Interiors',
    Icon: Home,
    recName: 'Commercial & Hardwood Panels',
    recWhy: 'Dependable, warp-resistant sheets for beds, TV units, partitions & ceilings.',
    href: '/products/commercial-plywood'
  }
];

const HIGHLIGHT_CARDS = [
  {
    tag: '15 DEC 2026 · CONFERENCE',
    title: 'Central University of Kerala Forum',
    image: '/assets/gallery/cuk-2026-felicitation.jpg',
    href: '/gallery',
    Icon: Award
  },
  {
    tag: 'SUSTAINABILITY',
    title: '5-Stage Timber Craft & UN SDGs',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    href: '/sustainability',
    Icon: Leaf
  },
  {
    tag: 'BUYER GUIDE',
    title: '60-Second Plywood Quality Check',
    image: '/assets/neom-edu/mi-plywood-anatomy.jpg',
    href: '/materials-intelligence',
    Icon: BookOpen
  },
  {
    tag: 'COMPANY & TEAM',
    title: 'About NEOM & Leadership Board',
    image: '/assets/neom-real/neom-facility-overview.jpg',
    href: '/about',
    Icon: Users
  }
];

export default function MobileAppHomeView() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [roomId, setRoomId] = useState('kitchen');

  const activeHero = HERO_QUICK_PANELS[heroIdx] || HERO_QUICK_PANELS[0];
  const activeRoom = ROOM_MATCHES.find((r) => r.id === roomId) || ROOM_MATCHES[0];

  const openAssistant = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('neom:open-assistant'));
    }
  };

  return (
    <div className="mapp-home" aria-label="NEOM Panels Mobile Application View">
      {/* 1. COMPACT APP HERO + INTERACTIVE PANEL SWITCHER */}
      <section className="mapp-hero">
        <div className="mapp-hero__top">
          <span className="mapp-status-pill">
            <span className="aq-live-dot" aria-hidden="true" />
            <span>NEOM PANELS · ENGINEERED WOOD</span>
          </span>

          <h1 className="mapp-hero__title">
            <span>ENGINEERED WOOD.</span>
            <span className="mapp-hero__mint">BUILT FOR DECADES.</span>
          </h1>

          <p className="mapp-hero__sub">
            Tap a panel line below to preview or swipe through our catalogue.
          </p>
        </div>

        {/* 4-Pill Segmented Switcher */}
        <div className="mapp-seg-tabs" role="tablist" aria-label="Preview panel lines">
          {HERO_QUICK_PANELS.map((item, idx) => {
            const active = idx === heroIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setHeroIdx(idx)}
                className={`mapp-seg-tab${active ? ' is-active' : ''}`}
              >
                {item.pill}
              </button>
            );
          })}
        </div>

        {/* Live Visual App Hero Card */}
        <div className="mapp-featured-card">
          <Link href={activeHero.href} className="mapp-featured-card__media">
            <img
              src={activeHero.image}
              alt={activeHero.title}
              width={720}
              height={460}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <span className="mapp-featured-card__badge">{activeHero.badge}</span>
          </Link>

          <div className="mapp-featured-card__body">
            <h2 className="mapp-featured-card__title">{activeHero.title}</h2>
            <p className="mapp-featured-card__desc">{activeHero.oneLiner}</p>

            <div className="mapp-featured-card__actions">
              <Link href={activeHero.href} className="mapp-btn mapp-btn--mint">
                <span>View Panel</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link href={activeHero.quoteHref} className="mapp-btn mapp-btn--ghost">
                <span>Get Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTAGRAM-STYLE QUICK STORY CIRCLES */}
      <section className="mapp-stories-band" aria-label="Quick shortcuts">
        <div className="mapp-stories-track">
          {STORY_SHORTCUTS.map((st) => (
            <Link key={st.id} href={st.href} className="mapp-story">
              <span className={`mapp-story__ring mapp-story__ring--${st.ring}`}>
                <img
                  src={st.image}
                  alt={st.label}
                  width={112}
                  height={112}
                  loading="eager"
                  decoding="async"
                />
              </span>
              <span className="mapp-story__label">{st.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. HORIZONTAL SWIPEABLE PRODUCT CATALOGUE SHELF */}
      <section className="mapp-shelf mapp-shelf--paper" aria-labelledby="mapp-cat-heading">
        <div className="mapp-shelf__head">
          <div>
            <span className="mapp-kicker">SWIPE CATALOGUE</span>
            <h2 id="mapp-cat-heading" className="mapp-h2">All 6 Panel Lines</h2>
          </div>
          <Link href="/products" className="mapp-see-all">
            <span>See All</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="mapp-hscroll">
          {SWIPE_PRODUCTS.map((prod) => (
            <article key={prod.slug} className="mapp-prod-card">
              <Link href={`/products/${prod.slug}`} className="mapp-prod-card__img">
                <img
                  src={prod.image}
                  alt={prod.name}
                  width={520}
                  height={340}
                  loading="eager"
                  decoding="async"
                />
                <span className="mapp-prod-card__tag">{prod.tag}</span>
              </Link>
              <div className="mapp-prod-card__body">
                <h3 className="mapp-prod-card__title">
                  <Link href={`/products/${prod.slug}`}>{prod.name}</Link>
                </h3>
                <p className="mapp-prod-card__sub">{prod.sub}</p>
                <div className="mapp-prod-card__row">
                  <Link href={`/products/${prod.slug}`} className="mapp-chip-link">
                    Specs <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?category=Product+Enquiry&product=${encodeURIComponent(prod.name)}`}
                    className="mapp-chip-link mapp-chip-link--outline"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. LAYMAN-FRIENDLY 2x2 "PICK BY NEED" QUICK MATCHER */}
      <section className="mapp-matcher" aria-labelledby="mapp-match-heading">
        <div className="mapp-shelf__head" style={{ paddingInline: 0 }}>
          <div>
            <span className="mapp-kicker mapp-kicker--mint">QUICK SELECTOR</span>
            <h2 id="mapp-match-heading" className="mapp-h2 mapp-h2--light">
              Choose by Your Space
            </h2>
          </div>
        </div>

        <div className="mapp-room-grid" role="tablist" aria-label="Select application need">
          {ROOM_MATCHES.map((rm) => {
            const active = rm.id === roomId;
            const Icon = rm.Icon;
            return (
              <button
                key={rm.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRoomId(rm.id)}
                className={`mapp-room-tile${active ? ' is-active' : ''}`}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{rm.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mapp-room-result">
          <span className="mapp-room-result__eyebrow">BEST MATCH</span>
          <strong className="mapp-room-result__title">{activeRoom.recName}</strong>
          <p className="mapp-room-result__desc">{activeRoom.recWhy}</p>
          <Link href={activeRoom.href} className="mapp-btn mapp-btn--mint mapp-btn--full">
            <span>Open {activeRoom.recName.split(' (')[0]}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5. SWIPEABLE HIGHLIGHTS: GALLERY, SUSTAINABILITY, GUIDE & ABOUT */}
      <section className="mapp-shelf mapp-shelf--paper" aria-labelledby="mapp-stories-heading">
        <div className="mapp-shelf__head">
          <div>
            <span className="mapp-kicker">EXPLORE NEOM</span>
            <h2 id="mapp-stories-heading" className="mapp-h2">Events, Craft &amp; Guides</h2>
          </div>
        </div>

        <div className="mapp-hscroll">
          {HIGHLIGHT_CARDS.map((card) => {
            const Icon = card.Icon;
            return (
              <Link key={card.href} href={card.href} className="mapp-story-card">
                <img
                  src={card.image}
                  alt=""
                  width={480}
                  height={320}
                  loading="eager"
                  decoding="async"
                  className="mapp-story-card__bg"
                />
                <div className="mapp-story-card__scrim" aria-hidden="true" />
                <span className="mapp-story-card__pill">
                  <Icon size={12} aria-hidden="true" />
                  <span>{card.tag}</span>
                </span>
                <div className="mapp-story-card__bottom">
                  <strong>{card.title}</strong>
                  <span className="mapp-story-card__go" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 6. COMPACT 1-ROW DIRECT CONNECT BAR */}
        <div className="mapp-connect-card">
          <div className="mapp-connect-card__text">
            <strong>Need quick pricing or advice?</strong>
            <span>Talk to our desk or ask NEOM AI in EN · हिंदी · മലയാളം</span>
          </div>
          <div className="mapp-connect-card__btns">
            <a href={COMPANY_INFO.phoneHref} className="mapp-action-chip">
              <Phone size={14} aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href={getWhatsAppHref('Hello NEOM Panels, I need help choosing a panel.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mapp-action-chip mapp-action-chip--wa"
            >
              <WhatsAppIcon size={15} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={openAssistant}
              className="mapp-action-chip mapp-action-chip--ai"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>AI Chat</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
