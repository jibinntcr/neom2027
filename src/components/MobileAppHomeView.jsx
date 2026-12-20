'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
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
import { COMPANY_INFO, SOCIAL_LINKS, getWhatsAppHref } from '@/lib/neom-data';
import { WhatsAppIcon, SocialBrandIcon } from '@/components/BrandIcons';

const HERO_PANELS = [
  {
    id: 'bwp',
    pill: 'Marine BWP',
    badge: 'IS 710 – BWP',
    title: 'ZEN WOOD ULTRA Marine',
    summary: '100% waterproof plywood for kitchens, baths & humid interiors.',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood',
    waMsg: 'Hello NEOM Panels, please share details & pricing for ZEN WOOD ULTRA (IS 710 BWP) Marine Plywood.'
  },
  {
    id: 'prelam',
    pill: 'Pre-Lam',
    badge: 'READY LAMINATE',
    title: 'Pre-Lam Particle Board',
    summary: 'Factory-finished decorative boards for fast wardrobes & offices.',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board',
    waMsg: 'Hello NEOM Panels, please share details & pricing for NEOM Pre-Laminated Particle Board.'
  },
  {
    id: 'shuttering',
    pill: 'Shuttering',
    badge: '12 · 16 · 18 MM PF',
    title: 'Film Face Shuttering',
    summary: 'Phenolic-film formwork sheets for smooth, repeatable concrete pours.',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood',
    waMsg: 'Hello NEOM Panels, please share details & pricing for NEOM Film Face Shuttering Plywood.'
  },
  {
    id: 'commercial',
    pill: 'Core Ply',
    badge: 'CALIBRATED CORE',
    title: 'Commercial & Hardwood',
    summary: 'Warp-free interior plywood for beds, cabinets & home carpentry.',
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    href: '/products/commercial-plywood',
    waMsg: 'Hello NEOM Panels, please share details & pricing for Commercial & Hardwood Plywood.'
  }
];

const QUICK_STORIES = [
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

const CATALOGUE_CARDS = [
  {
    slug: 'zen-wood-ultra-marine-plywood',
    tag: 'IS 710 – BWP',
    name: 'ZEN WOOD ULTRA',
    benefit: 'Waterproof kitchens & marine joinery',
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg'
  },
  {
    slug: 'pre-laminated-particle-board',
    tag: 'READY FINISH',
    name: 'Pre-Lam Particle Board',
    benefit: 'Modular wardrobes & office desks',
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg'
  },
  {
    slug: 'film-face-shuttering-plywood',
    tag: '12 / 16 / 18 MM',
    name: 'Film Face Shuttering',
    benefit: 'Reusable slab & column formwork',
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg'
  },
  {
    slug: 'commercial-plywood',
    tag: 'INTERIOR CORE',
    name: 'Commercial Plywood',
    benefit: 'Smooth sheets for dry home interiors',
    image: '/assets/neom-brand/face-edge-commercial.jpg'
  },
  {
    slug: 'hardwood-panels',
    tag: 'DENSE CORE',
    name: 'Hardwood Panels',
    benefit: 'High screw-holding structural joinery',
    image: '/assets/neom-real/neom-hardwood-panels.jpg'
  },
  {
    slug: 'neom-packing-grade-plywood',
    tag: 'LOGISTICS',
    name: 'Packing Grade Plywood',
    benefit: 'Export crates, boxes & pallet skids',
    image: '/assets/neom-brand/face-edge-packing.jpg'
  }
];

const CUSTOMER_SPACES = [
  {
    id: 'kitchen',
    label: 'Kitchen & Bath',
    Icon: Droplets,
    pick: 'ZEN WOOD ULTRA (IS 710 – BWP)',
    reason: 'Boiling-water-proof marine bond built for wet cabinets & coastal homes.',
    href: '/products/zen-wood-ultra-marine-plywood',
    waMsg: 'Hi NEOM Panels, I need waterproof plywood for a kitchen / bathroom project.'
  },
  {
    id: 'wardrobe',
    label: 'Wardrobes',
    Icon: Layers,
    pick: 'Pre-Lam Board & STARWOOD',
    reason: 'Ready decorative laminate finish for fast, clean modular wardrobes.',
    href: '/products/pre-laminated-particle-board',
    waMsg: 'Hi NEOM Panels, I need panels for wardrobes / modular furniture.'
  },
  {
    id: 'construction',
    label: 'Site Formwork',
    Icon: Building2,
    pick: 'NEOM Film Face Shuttering',
    reason: 'Phenolic film coating (12, 16 & 18 mm) for repeated concrete pours.',
    href: '/products/film-face-shuttering-plywood',
    waMsg: 'Hi NEOM Panels, I need Film Face Shuttering Plywood for construction formwork.'
  },
  {
    id: 'home',
    label: 'Living & Beds',
    Icon: Home,
    pick: 'Commercial & Hardwood Ply',
    reason: 'Balanced, warp-free sheets for beds, TV units & living room furniture.',
    href: '/products/commercial-plywood',
    waMsg: 'Hi NEOM Panels, I need Commercial / Hardwood Plywood for home furniture.'
  }
];

const DISCOVER_CARDS = [
  {
    tag: '15 DEC 2026',
    title: 'CUK National Conference',
    image: '/assets/gallery/cuk-2026-felicitation.jpg',
    href: '/gallery',
    Icon: Award
  },
  {
    tag: 'ECO CRAFT',
    title: '5-Stage Sustainable Craft',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    href: '/sustainability',
    Icon: Leaf
  },
  {
    tag: 'BUYER GUIDE',
    title: '60-Sec Plywood Checklist',
    image: '/assets/neom-edu/mi-plywood-anatomy.jpg',
    href: '/materials-intelligence',
    Icon: BookOpen
  },
  {
    tag: 'LEADERSHIP',
    title: 'About NEOM & Team',
    image: '/assets/neom-real/neom-facility-overview.jpg',
    href: '/about',
    Icon: Users
  }
];

export default function MobileAppHomeView() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [spaceId, setSpaceId] = useState('kitchen');

  const activeHero = HERO_PANELS[heroIdx] || HERO_PANELS[0];
  const activeSpace = CUSTOMER_SPACES.find((s) => s.id === spaceId) || CUSTOMER_SPACES[0];

  const openAssistant = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('neom:open-assistant'));
    }
  };

  return (
    <div className="mapp-home" aria-label="NEOM Panels Mobile Customer Experience">
      {/* 1. CUSTOMER-FIRST HERO WITH BREATHABLE SPACING & ICON-LOGO ACTIONS */}
      <section className="mapp-hero">
        <span className="mapp-status-pill">
          <span className="aq-live-dot" aria-hidden="true" />
          <span>NEOM PANELS · INDIA</span>
        </span>

        <h1 className="mapp-hero__title">
          <span>RIGHT WOOD PANEL</span>
          <span className="mapp-hero__mint">FOR EVERY SPACE.</span>
        </h1>

        <p className="mapp-hero__sub">
          Tap a grade to preview specs, or tap an icon to connect instantly.
        </p>

        {/* Horizontal 44px+ Touch-Target Grade Selector */}
        <div className="mapp-pill-strip" role="tablist" aria-label="Preview panel grades">
          {HERO_PANELS.map((item, idx) => {
            const active = idx === heroIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setHeroIdx(idx)}
                className={`mapp-grade-pill${active ? ' is-active' : ''}`}
              >
                {item.pill}
              </button>
            );
          })}
        </div>

        {/* Clean Featured Card — 16px Readability + Pure Brand Logo Buttons */}
        <article className="mapp-featured-card">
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
            <p className="mapp-featured-card__desc">{activeHero.summary}</p>

            <div className="mapp-featured-card__bar">
              <Link href={activeHero.href} className="mapp-btn mapp-btn--mint mapp-btn--grow">
                <span>View Details</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>

              <a
                href={getWhatsAppHref(activeHero.waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mapp-logo-btn mapp-logo-btn--wa"
                aria-label={`Ask about ${activeHero.title} on WhatsApp`}
                title="WhatsApp"
              >
                <WhatsAppIcon size={21} />
              </a>

              <a
                href={COMPANY_INFO.phoneHref}
                className="mapp-logo-btn mapp-logo-btn--call"
                aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
                title="Call NEOM Panels"
              >
                <Phone size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* 2. QUICK VISUAL STORY CIRCLES (68px x 76px TAP TARGETS) */}
      <section className="mapp-stories-band" aria-label="Quick product and event shortcuts">
        <div className="mapp-stories-track">
          {QUICK_STORIES.map((st) => (
            <Link key={st.id} href={st.href} className="mapp-story">
              <span className={`mapp-story__ring mapp-story__ring--${st.ring}`}>
                <img
                  src={st.image}
                  alt={st.label}
                  width={116}
                  height={116}
                  loading="eager"
                  decoding="async"
                />
              </span>
              <span className="mapp-story__label">{st.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. SWIPEABLE VISUAL CATALOGUE (CLEAR PEEK OVERFLOW CUE + MINIMAL COPY) */}
      <section className="mapp-shelf mapp-shelf--paper" aria-labelledby="mapp-cat-heading">
        <div className="mapp-shelf__head">
          <div>
            <span className="mapp-kicker">SWIPE RANGE →</span>
            <h2 id="mapp-cat-heading" className="mapp-h2">Our Panel Catalogue</h2>
          </div>
          <Link href="/products" className="mapp-see-all">
            <span>All 6</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mapp-hscroll">
          {CATALOGUE_CARDS.map((prod) => (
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
                <p className="mapp-prod-card__sub">{prod.benefit}</p>

                <div className="mapp-prod-card__row">
                  <Link href={`/products/${prod.slug}`} className="mapp-chip-link">
                    <span>Explore</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppHref(`Hello NEOM Panels, please share details for ${prod.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mapp-logo-btn mapp-logo-btn--wa-sm"
                    aria-label={`WhatsApp enquiry for ${prod.name}`}
                  >
                    <WhatsAppIcon size={19} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. CUSTOMER SPACE SELECTOR ("WHERE ARE YOU USING IT?") */}
      <section className="mapp-matcher" aria-labelledby="mapp-match-heading">
        <div className="mapp-matcher__head">
          <span className="mapp-kicker mapp-kicker--mint">SIMPLE BUYER HELPER</span>
          <h2 id="mapp-match-heading" className="mapp-h2 mapp-h2--light">
            Where are you building?
          </h2>
        </div>

        <div className="mapp-room-grid" role="tablist" aria-label="Choose your space">
          {CUSTOMER_SPACES.map((sp) => {
            const active = sp.id === spaceId;
            const Icon = sp.Icon;
            return (
              <button
                key={sp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSpaceId(sp.id)}
                className={`mapp-room-tile${active ? ' is-active' : ''}`}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{sp.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mapp-room-result">
          <span className="mapp-room-result__eyebrow">RECOMMENDED PANEL</span>
          <strong className="mapp-room-result__title">{activeSpace.pick}</strong>
          <p className="mapp-room-result__desc">{activeSpace.reason}</p>

          <div className="mapp-featured-card__bar">
            <Link href={activeSpace.href} className="mapp-btn mapp-btn--mint mapp-btn--grow">
              <span>See Specifications</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppHref(activeSpace.waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mapp-logo-btn mapp-logo-btn--wa"
              aria-label={`WhatsApp about ${activeSpace.pick}`}
            >
              <WhatsAppIcon size={21} />
            </a>
          </div>
        </div>
      </section>

      {/* 5. SWIPEABLE VISUAL HIGHLIGHTS + PURE LOGO DIRECT CONNECT DOCK */}
      <section className="mapp-shelf mapp-shelf--paper" aria-labelledby="mapp-stories-heading">
        <div className="mapp-shelf__head">
          <div>
            <span className="mapp-kicker">DISCOVER →</span>
            <h2 id="mapp-stories-heading" className="mapp-h2">Events, Craft &amp; Guides</h2>
          </div>
        </div>

        <div className="mapp-hscroll">
          {DISCOVER_CARDS.map((card) => {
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
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Pure Brand-Logo Direct Connect Dock (No written "WhatsApp" text!) */}
        <div className="mapp-connect-card">
          <div className="mapp-connect-card__text">
            <strong>Direct Desk &amp; Instant Support</strong>
            <span>Tap an icon to message, call, email or open AI guidance.</span>
          </div>

          <div className="mapp-logo-dock" role="group" aria-label="Direct contact channels">
            <a
              href={getWhatsAppHref('Hello NEOM Panels, I would like assistance choosing panels.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mapp-dock-circle mapp-dock-circle--wa"
              aria-label="WhatsApp NEOM Panels"
              title="WhatsApp"
            >
              <WhatsAppIcon size={22} />
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="mapp-dock-circle"
              aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
              title={COMPANY_INFO.phoneDisplay}
            >
              <Phone size={19} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={openAssistant}
              className="mapp-dock-circle mapp-dock-circle--ai"
              aria-label="Open Trilingual AI Assistant (EN, Hindi, Malayalam)"
              title="AI Assistant"
            >
              <Sparkles size={19} aria-hidden="true" />
            </button>

            <a
              href={COMPANY_INFO.emailHref}
              className="mapp-dock-circle"
              aria-label={`Email ${COMPANY_INFO.email}`}
              title={COMPANY_INFO.email}
            >
              <Mail size={19} aria-hidden="true" />
            </a>

            {SOCIAL_LINKS.filter((s) => s.id === 'linkedin').map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mapp-dock-circle"
                aria-label={soc.name}
                title={soc.name}
              >
                <SocialBrandIcon id={soc.id} size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
