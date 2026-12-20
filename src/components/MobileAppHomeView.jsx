'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  Sparkles,
  Share2,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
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

const STORIES = [
  {
    id: 'bwp',
    label: 'Marine BWP',
    subtitle: 'IS 710 · Boiling Water Proof',
    title: 'ZEN WOOD ULTRA Marine Plywood',
    caption: '100% waterproof PF-bonded marine plywood engineered for modular kitchens, bathrooms & coastal homes.',
    chips: ['IS 710 – BWP', '100% Waterproof', 'Kitchen & Marine'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    href: '/products/zen-wood-ultra-marine-plywood',
    ring: 'mint',
    waMsg: 'Hello NEOM Panels, please share pricing & specs for ZEN WOOD ULTRA (IS 710 BWP) Marine Plywood.'
  },
  {
    id: 'prelam',
    label: 'Pre-Lam',
    subtitle: 'Factory Decorative Finish',
    title: 'NEOM Pre-Lam Particle Board',
    caption: 'Ready-laminated engineered boards for fast, clean modular wardrobes, workstations & shelving.',
    chips: ['Ready Laminate', 'Smooth CNC Cut', 'Modular & Office'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    href: '/products/pre-laminated-particle-board',
    ring: 'mint',
    waMsg: 'Hello NEOM Panels, please share shade options & pricing for NEOM Pre-Laminated Particle Board.'
  },
  {
    id: 'shuttering',
    label: 'Shuttering',
    subtitle: '12 · 16 · 18 mm Phenolic Film',
    title: 'NEOM Film Face Shuttering',
    caption: 'High-compression phenolic-film formwork sheets built for smooth, repeatable slab & column pours.',
    chips: ['12 / 16 / 18 mm', 'Phenolic Film', 'Repeated Pours'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    href: '/products/film-face-shuttering-plywood',
    ring: 'timber',
    waMsg: 'Hello NEOM Panels, please share pricing for 12/16/18 mm Film Face Shuttering Plywood.'
  },
  {
    id: 'starwood',
    label: 'Starwood',
    subtitle: 'Architectural Series',
    title: 'STARWOOD Tiered Plywood',
    caption: 'Calibrated architectural plywood across Supreme, Ultra & Plus tiers for luxury interior joinery.',
    chips: ['Supreme · Ultra', '±0.3 mm Core', 'Designer Joinery'],
    image: '/assets/starwoods-brand-showcase.jpg',
    href: '/products#starwood',
    ring: 'timber',
    waMsg: 'Hello NEOM Panels, please share details on the STARWOOD architectural plywood tiers.'
  },
  {
    id: 'events',
    label: 'CUK Event',
    subtitle: '15–16 Dec 2026 · National Forum',
    title: 'Sustainable Business Panel',
    caption: 'NEOM Panels leadership at Central University of Kerala discussing AI, sustainability & responsible growth.',
    chips: ['National Forum', 'Sustainability', '4 Event Photos'],
    image: '/assets/gallery/cuk-2026-felicitation.jpg',
    href: '/gallery',
    ring: 'live',
    waMsg: 'Hello NEOM Panels, I visited your Events Gallery and would like to connect.'
  },
  {
    id: 'eco',
    label: 'Eco Craft',
    subtitle: 'Responsible Manufacturing',
    title: '5-Stage Calibrated Craft',
    caption: 'Precision veneer grading, cross-lamination and multi-daylight hot pressing for long-life timber yield.',
    chips: ['SDG 12 · 9 · 15', 'Hot-Press Cured', 'Batch Verified'],
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    href: '/sustainability',
    ring: 'mint',
    waMsg: 'Hello NEOM Panels, I would like to learn more about your manufacturing & supply.'
  }
];

const FEED_FILTERS = [
  { id: 'all', label: 'Popular' },
  { id: 'waterproof', label: 'Marine BWP' },
  { id: 'modular', label: 'Pre-Lam' },
  { id: 'formwork', label: 'Shuttering' },
  { id: 'interior', label: 'Interior Core' }
];

const FEED_POSTS = [
  {
    slug: 'zen-wood-ultra-marine-plywood',
    category: 'waterproof',
    featured: true,
    name: 'ZEN WOOD ULTRA Marine',
    meta: 'IS 710 – BWP · Marine Grade',
    badge: '100% Waterproof',
    caption: 'Boiling-water-proof marine plywood built for wet kitchens, vanity cabinets & humid interiors.',
    chips: ['IS 710 Certified', 'Kitchen & Bath', 'PF Resin Bond'],
    image: '/assets/neom-products/zen-wood-ultra-marine-plywood.jpg',
    waMsg: 'Hello NEOM Panels, please share price & details for ZEN WOOD ULTRA (IS 710 BWP) Marine Plywood.'
  },
  {
    slug: 'pre-laminated-particle-board',
    category: 'modular',
    featured: true,
    name: 'Pre-Laminated Particle Board',
    meta: 'NEOM · Decorative Board',
    badge: 'Ready Finish',
    caption: 'Factory-pressed decorative laminate surface for rapid modular wardrobes, office desks & shelves.',
    chips: ['No Extra Laminate', 'Clean Edge-Band', 'Cost Smart'],
    image: '/assets/neom-products/neom-pre-laminated-particle-board.jpg',
    waMsg: 'Hello NEOM Panels, please share details & pricing for NEOM Pre-Laminated Particle Board.'
  },
  {
    slug: 'film-face-shuttering-plywood',
    category: 'formwork',
    featured: true,
    name: 'Film Face Shuttering Plywood',
    meta: 'NEOM · 12 / 16 / 18 mm PF',
    badge: 'Formwork Grade',
    caption: 'Protective phenolic film face with high-density core for smooth slabs, beams & repeated concrete pours.',
    chips: ['12 · 16 · 18 mm', 'Phenolic Film', 'Multi-Repeat'],
    image: '/assets/neom-products/neom-film-face-shuttering-plywood.jpg',
    waMsg: 'Hello NEOM Panels, please share details & pricing for NEOM Film Face Shuttering Plywood.'
  },
  {
    slug: 'commercial-plywood',
    category: 'interior',
    featured: false,
    name: 'Commercial Plywood',
    meta: 'NEOM · Calibrated Interior Core',
    badge: 'Interior Grade',
    caption: 'Smooth, warp-free interior sheets ideal for beds, living room units, ceilings & clean carpentry.',
    chips: ['Balanced 6-Ply', 'Smooth Face', 'Dry Interiors'],
    image: '/assets/neom-brand/face-edge-commercial.jpg',
    waMsg: 'Hello NEOM Panels, please share details & pricing for Commercial Plywood.'
  },
  {
    slug: 'hardwood-panels',
    category: 'interior',
    featured: false,
    name: 'Hardwood Panels',
    meta: 'NEOM · High-Density Structural',
    badge: 'High Screw Grip',
    caption: 'Dense hardwood veneer core engineered for heavy furniture frames, tall shutters & commercial fit-outs.',
    chips: ['Dense Hardwood', 'High Load', 'CNC Ready'],
    image: '/assets/neom-real/neom-hardwood-panels.jpg',
    waMsg: 'Hello NEOM Panels, please share details & pricing for Hardwood Panels.'
  },
  {
    slug: 'neom-packing-grade-plywood',
    category: 'formwork',
    featured: false,
    name: 'Packing Grade Plywood',
    meta: 'NEOM · Industrial Logistics',
    badge: 'Crate & Pallet',
    caption: 'Reliable nail-holding utility sheets for export crates, machinery boxes & warehouse pallet skids.',
    chips: ['Export Crates', 'Strong Nail Grip', 'Bulk Supply'],
    image: '/assets/neom-brand/face-edge-packing.jpg',
    waMsg: 'Hello NEOM Panels, please share bulk supply details for Packing Grade Plywood.'
  }
];

const CHAT_ADVISOR_SPACES = [
  {
    id: 'kitchen',
    label: 'Kitchen & Bath',
    Icon: Droplets,
    pick: 'ZEN WOOD ULTRA · IS 710 BWP',
    reply: 'Best match for wet zones — 100% boiling-water-proof marine bond resists steam and sink leaks.',
    href: '/products/zen-wood-ultra-marine-plywood',
    waMsg: 'Hi NEOM Panels, I need waterproof IS 710 BWP plywood for a kitchen / bathroom project.'
  },
  {
    id: 'wardrobe',
    label: 'Wardrobes',
    Icon: Layers,
    pick: 'Pre-Lam Board & STARWOOD',
    reply: 'Factory-finished decorative surface cuts carpentry time and gives clean, uniform wardrobe shutters.',
    href: '/products/pre-laminated-particle-board',
    waMsg: 'Hi NEOM Panels, I need panels for modular wardrobes / office storage.'
  },
  {
    id: 'construction',
    label: 'Site Formwork',
    Icon: Building2,
    pick: 'Film Face Shuttering (12/16/18 mm)',
    reply: 'Phenolic film coating prevents concrete sticking and handles multiple slab & column repetitions.',
    href: '/products/film-face-shuttering-plywood',
    waMsg: 'Hi NEOM Panels, I need Film Face Shuttering Plywood for concrete formwork.'
  },
  {
    id: 'home',
    label: 'Beds & Living',
    Icon: Home,
    pick: 'Commercial & Hardwood Plywood',
    reply: 'Calibrated, warp-free sheets with strong screw grip for beds, TV consoles and dry room joinery.',
    href: '/products/commercial-plywood',
    waMsg: 'Hi NEOM Panels, I need Commercial / Hardwood Plywood for home furniture.'
  }
];

const REELS_CARDS = [
  {
    tag: '15 Dec 2026',
    title: 'CUK National Conference',
    sub: '4 Event Photos',
    image: '/assets/gallery/cuk-2026-felicitation.jpg',
    href: '/gallery',
    Icon: Award
  },
  {
    tag: 'Eco Craft',
    title: '5-Stage Panel Making',
    sub: 'Inside Facility',
    image: '/assets/neom-real/neom-hot-press-machinery.jpg',
    href: '/sustainability',
    Icon: Leaf
  },
  {
    tag: 'Buyer Guide',
    title: '60-Sec Plywood Check',
    sub: 'Quick Tips',
    image: '/assets/neom-edu/mi-plywood-anatomy.jpg',
    href: '/materials-intelligence',
    Icon: BookOpen
  },
  {
    tag: 'Leadership',
    title: 'Meet the NEOM Team',
    sub: 'About Us',
    image: '/assets/neom-real/neom-facility-overview.jpg',
    href: '/about',
    Icon: Users
  }
];

export default function MobileAppHomeView() {
  const [filterId, setFilterId] = useState('all');
  const [showAllFeed, setShowAllFeed] = useState(false);
  const [spaceId, setSpaceId] = useState('kitchen');
  const [storyIdx, setStoryIdx] = useState(null);
  const [copiedSlug, setCopiedSlug] = useState(null);

  const visiblePosts =
    filterId === 'all'
      ? showAllFeed
        ? FEED_POSTS
        : FEED_POSTS.filter((p) => p.featured)
      : FEED_POSTS.filter((p) => p.category === filterId);

  const activeSpace =
    CHAT_ADVISOR_SPACES.find((s) => s.id === spaceId) || CHAT_ADVISOR_SPACES[0];

  const activeStory = storyIdx !== null ? STORIES[storyIdx] : null;

  useEffect(() => {
    if (storyIdx === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setStoryIdx(null);
      if (e.key === 'ArrowRight') setStoryIdx((i) => (i + 1) % STORIES.length);
      if (e.key === 'ArrowLeft') setStoryIdx((i) => (i - 1 + STORIES.length) % STORIES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [storyIdx]);

  const openSearch = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('neom:open-search'));
    }
  };

  const openAssistant = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('neom:open-assistant'));
    }
  };

  const handleShare = async (post) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/products/${post.slug}`
        : `https://www.neompanels.com/products/${post.slug}`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${post.name} — NEOM Panels`,
          text: post.caption,
          url: shareUrl
        });
        return;
      } catch (_) {
        // User cancelled or share unavailable
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedSlug(post.slug);
        setTimeout(() => setCopiedSlug(null), 1800);
      } catch (_) {}
    }
  };

  return (
    <div className="mapp-home" aria-label="NEOM Panels Mobile App">
      {/* 1. INSTAGRAM-STYLE TOP STORIES TRAY + SEARCH PILL */}
      <section className="mapp-top-stage">
        <div className="mapp-stories-track" role="list" aria-label="Featured highlights stories">
          {STORIES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              role="listitem"
              onClick={() => setStoryIdx(idx)}
              className="mapp-story-btn"
              aria-label={`Open ${st.label} story highlight`}
            >
              <span className={`mapp-story__ring mapp-story__ring--${st.ring}`}>
                <img
                  src={st.image}
                  alt={st.label}
                  width={120}
                  height={120}
                  loading="eager"
                  fetchPriority={idx < 4 ? 'high' : 'auto'}
                  decoding="async"
                />
              </span>
              <span className="mapp-story__label">{st.label}</span>
            </button>
          ))}
        </div>

        {/* Facebook / WhatsApp-Style Instant Search Bar */}
        <div className="mapp-search-wrap">
          <button
            type="button"
            onClick={openSearch}
            className="mapp-search-pill"
            aria-label="Search plywood, marine BWP, shuttering or guides"
          >
            <Search size={16} aria-hidden="true" />
            <span>Search marine BWP, pre-lam, shuttering…</span>
          </button>
        </div>

        {/* Clean Horizontal Filter Chips */}
        <div className="mapp-chip-bar" role="tablist" aria-label="Filter wood panels">
          {FEED_FILTERS.map((f) => {
            const active = f.id === filterId;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilterId(f.id);
                  setShowAllFeed(false);
                }}
                className={`mapp-filter-chip${active ? ' is-active' : ''}`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. SOCIAL FEED — CLEAN INSTAGRAM / FACEBOOK PRODUCT CARDS */}
      <section className="mapp-feed-section" aria-label="Engineered wood panels">
        <div className="mapp-feed-list">
          {visiblePosts.map((post, idx) => {
            const isCopied = copiedSlug === post.slug;
            return (
              <article key={post.slug} className="mapp-post-card">
                {/* Social Post Header */}
                <div className="mapp-post-card__header">
                  <Link href={`/products/${post.slug}`} className="mapp-post-card__avatar">
                    <img
                      src={post.image}
                      alt=""
                      width={72}
                      height={72}
                      loading="eager"
                      decoding="async"
                    />
                  </Link>
                  <div className="mapp-post-card__titles">
                    <h2 className="mapp-post-card__name">
                      <Link href={`/products/${post.slug}`}>{post.name}</Link>
                    </h2>
                    <span className="mapp-post-card__meta">{post.meta}</span>
                  </div>
                  <span className="mapp-post-card__badge">{post.badge}</span>
                </div>

                {/* Crisp Edge-to-Edge Visual Frame */}
                <Link href={`/products/${post.slug}`} className="mapp-post-card__media">
                  <img
                    src={post.image}
                    alt={post.name}
                    width={720}
                    height={450}
                    loading="eager"
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </Link>

                {/* Micro Spec Chips + Concise 2-Line Caption + Brand Logo Actions */}
                <div className="mapp-post-card__body">
                  <div className="mapp-post-card__chips">
                    {post.chips.map((ch) => (
                      <span key={ch}>{ch}</span>
                    ))}
                  </div>

                  <p className="mapp-post-card__caption">{post.caption}</p>

                  <div className="mapp-post-card__actions">
                    <Link href={`/products/${post.slug}`} className="mapp-action-primary">
                      <span>View Specs</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    <a
                      href={getWhatsAppHref(post.waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mapp-icon-circle mapp-icon-circle--wa"
                      aria-label={`Ask about ${post.name} on WhatsApp`}
                      title="WhatsApp"
                    >
                      <WhatsAppIcon size={20} />
                    </a>

                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="mapp-icon-circle"
                      aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
                      title="Call"
                    >
                      <Phone size={17} aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleShare(post)}
                      className="mapp-icon-circle"
                      aria-label={`Share ${post.name}`}
                      title={isCopied ? 'Link copied' : 'Share'}
                    >
                      {isCopied ? (
                        <Check size={17} aria-hidden="true" />
                      ) : (
                        <Share2 size={17} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filterId === 'all' && !showAllFeed && (
          <div className="mapp-feed-more">
            <button
              type="button"
              onClick={() => setShowAllFeed(true)}
              className="mapp-more-pill"
            >
              <span>Show All 6 Panel Lines</span>
            </button>
            <Link href="/products" className="mapp-more-link">
              <span>Full Catalogue</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* 3. WHATSAPP-STYLE INTERACTIVE "QUICK PANEL ADVISOR" */}
      <section className="mapp-wa-advisor" aria-labelledby="mapp-advisor-title">
        <div className="mapp-wa-card">
          <div className="mapp-wa-card__top">
            <span className="mapp-wa-card__avatar" aria-hidden="true">
              <img src="/assets/neom-icon-n.png" alt="" width={16} height={19} />
              <span className="mapp-wa-card__online" />
            </span>
            <div>
              <h2 id="mapp-advisor-title" className="mapp-wa-card__name">
                NEOM Panel Finder
              </h2>
              <span className="mapp-wa-card__status">Tap your space for instant match</span>
            </div>
          </div>

          <div className="mapp-wa-bubble mapp-wa-bubble--in">
            Where are you using the wood panel?
          </div>

          <div className="mapp-wa-chips" role="tablist" aria-label="Select application area">
            {CHAT_ADVISOR_SPACES.map((sp) => {
              const active = sp.id === spaceId;
              const Icon = sp.Icon;
              return (
                <button
                  key={sp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSpaceId(sp.id)}
                  className={`mapp-wa-chip${active ? ' is-active' : ''}`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{sp.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mapp-wa-bubble mapp-wa-bubble--reply">
            <span className="mapp-wa-bubble__tag">Recommended Match</span>
            <strong className="mapp-wa-bubble__pick">{activeSpace.pick}</strong>
            <p className="mapp-wa-bubble__text">{activeSpace.reply}</p>

            <div className="mapp-wa-bubble__cta">
              <Link href={activeSpace.href} className="mapp-action-primary mapp-action-primary--mint">
                <span>Open Panel</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppHref(activeSpace.waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="mapp-icon-circle mapp-icon-circle--wa"
                aria-label={`WhatsApp quote for ${activeSpace.pick}`}
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INSTAGRAM REELS-STYLE VERTICAL HIGHLIGHTS + DIRECT LOGO BAR */}
      <section className="mapp-reels-section" aria-labelledby="mapp-reels-heading">
        <div className="mapp-sec-bar">
          <div>
            <h2 id="mapp-reels-heading" className="mapp-sec-title">
              Highlights &amp; Guides
            </h2>
            <span className="mapp-sec-sub">Events, sustainable craft &amp; quick checklists</span>
          </div>
          <Link href="/gallery" className="mapp-sec-link">
            <span>Gallery</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="mapp-reels-track">
          {REELS_CARDS.map((card) => {
            const Icon = card.Icon;
            return (
              <Link key={card.href} href={card.href} className="mapp-reel-card">
                <img
                  src={card.image}
                  alt=""
                  width={360}
                  height={480}
                  loading="eager"
                  decoding="async"
                  className="mapp-reel-card__img"
                />
                <span className="mapp-reel-card__scrim" aria-hidden="true" />
                <span className="mapp-reel-card__tag">
                  <Icon size={11} aria-hidden="true" />
                  <span>{card.tag}</span>
                </span>
                <div className="mapp-reel-card__foot">
                  <strong>{card.title}</strong>
                  <span>{card.sub}</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Sleek iOS / WhatsApp Grouped Direct Connect Strip */}
        <div className="mapp-direct-strip">
          <div className="mapp-direct-strip__head">
            <strong>Direct Support Desk</strong>
            <span>Tap an icon to message, call, email or chat in EN / हिं / മലയാളം</span>
          </div>

          <div className="mapp-logo-dock" role="group" aria-label="Direct contact channels">
            <a
              href={getWhatsAppHref('Hello NEOM Panels, I would like assistance choosing panels.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mapp-dock-circle mapp-dock-circle--wa"
              aria-label="WhatsApp NEOM Panels"
            >
              <WhatsAppIcon size={21} />
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="mapp-dock-circle"
              aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
            >
              <Phone size={18} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={openAssistant}
              className="mapp-dock-circle mapp-dock-circle--ai"
              aria-label="Open NEOM AI Assistant"
            >
              <Sparkles size={18} aria-hidden="true" />
            </button>

            <a
              href={COMPANY_INFO.emailHref}
              className="mapp-dock-circle"
              aria-label={`Email ${COMPANY_INFO.email}`}
            >
              <Mail size={18} aria-hidden="true" />
            </a>

            {SOCIAL_LINKS.filter((s) => s.id === 'linkedin').map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mapp-dock-circle"
                aria-label={soc.name}
              >
                <SocialBrandIcon id={soc.id} size={17} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-SCREEN INSTAGRAM-STYLE STORY VIEWER MODAL */}
      {activeStory && (
        <div
          className="mapp-story-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeStory.title} story`}
        >
          <div className="mapp-story-viewer__card">
            <img
              src={activeStory.image}
              alt={activeStory.title}
              className="mapp-story-viewer__bg"
            />
            <div className="mapp-story-viewer__scrim" aria-hidden="true" />

            {/* Top Segmented Progress Bars + Header */}
            <div className="mapp-story-viewer__top">
              <div className="mapp-story-viewer__bars" aria-hidden="true">
                {STORIES.map((s, i) => (
                  <span
                    key={s.id}
                    className={`mapp-story-viewer__bar${
                      i < storyIdx ? ' is-seen' : i === storyIdx ? ' is-current' : ''
                    }`}
                  />
                ))}
              </div>

              <div className="mapp-story-viewer__meta">
                <div className="mapp-story-viewer__brand">
                  <span className="mapp-story-viewer__logo">
                    <img src="/assets/neom-icon-n.png" alt="" width={14} height={17} />
                  </span>
                  <div>
                    <strong>{activeStory.label}</strong>
                    <span>{activeStory.subtitle}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStoryIdx(null)}
                  className="mapp-story-viewer__close"
                  aria-label="Close story"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Tap Left / Right Navigation Zones */}
            <div className="mapp-story-viewer__navzones">
              <button
                type="button"
                className="mapp-story-viewer__zone mapp-story-viewer__zone--prev"
                onClick={() => setStoryIdx((i) => (i - 1 + STORIES.length) % STORIES.length)}
                aria-label="Previous story"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="mapp-story-viewer__zone mapp-story-viewer__zone--next"
                onClick={() => setStoryIdx((i) => (i + 1) % STORIES.length)}
                aria-label="Next story"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Bottom Caption & Instant Action Bar */}
            <div className="mapp-story-viewer__bottom">
              <div className="mapp-story-viewer__chips">
                {activeStory.chips.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              <h3 className="mapp-story-viewer__title">{activeStory.title}</h3>
              <p className="mapp-story-viewer__desc">{activeStory.caption}</p>

              <div className="mapp-story-viewer__actions">
                <Link
                  href={activeStory.href}
                  onClick={() => setStoryIdx(null)}
                  className="mapp-action-primary mapp-action-primary--mint"
                >
                  <span>Open Full Details</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppHref(activeStory.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mapp-icon-circle mapp-icon-circle--wa"
                  aria-label={`WhatsApp about ${activeStory.title}`}
                >
                  <WhatsAppIcon size={21} />
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="mapp-icon-circle mapp-icon-circle--glass"
                  aria-label="Call NEOM Panels"
                >
                  <Phone size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
