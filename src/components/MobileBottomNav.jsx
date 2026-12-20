'use client';

import Link from 'next/link';

function HomeIcon({ filled }) {
  if (filled) {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.18 2.75a1.25 1.25 0 0 1 1.64 0l7.75 6.68c.27.24.43.58.43.95V19.5A2 2 0 0 1 19 21.5h-4.35a.9.9 0 0 1-.9-.9v-4.85a1.75 1.75 0 1 0-3.5 0v4.85a.9.9 0 0 1-.9.9H5a2 2 0 0 1-2-2v-9.12c0-.37.16-.71.43-.95l7.75-6.68Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.6 10.25 12 3.15l8.4 7.1v9.25A1.5 1.5 0 0 1 18.9 21h-4.15v-5a2.75 2.75 0 0 0-5.5 0v5H5.1a1.5 1.5 0 0 1-1.5-1.5v-9.25Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductsShowcaseIcon({ filled }) {
  if (filled) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.8" y="2.8" width="8.2" height="8.2" rx="2.6" fill="currentColor" />
        <rect x="13" y="2.8" width="8.2" height="8.2" rx="2.6" fill="currentColor" />
        <rect x="2.8" y="13" width="8.2" height="8.2" rx="2.6" fill="currentColor" />
        <rect x="13" y="13" width="8.2" height="8.2" rx="2.6" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.4" y="3.4" width="7.2" height="7.2" rx="2.2" stroke="currentColor" strokeWidth="1.95" />
      <rect x="13.4" y="3.4" width="7.2" height="7.2" rx="2.2" stroke="currentColor" strokeWidth="1.95" />
      <rect x="3.4" y="13.4" width="7.2" height="7.2" rx="2.2" stroke="currentColor" strokeWidth="1.95" />
      <rect x="13.4" y="13.4" width="7.2" height="7.2" rx="2.2" stroke="currentColor" strokeWidth="1.95" />
    </svg>
  );
}

function PaperPlaneEnquireIcon({ filled }) {
  if (filled) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21.44 2.56a1.45 1.45 0 0 0-1.52-.32L3.38 8.38a1.45 1.45 0 0 0-.1 2.68l6.36 2.9 6.08-6.08a.75.75 0 0 1 1.06 1.06l-6.08 6.08 2.9 6.36a1.45 1.45 0 0 0 2.68-.1l6.14-16.54a1.45 1.45 0 0 0-.32-1.52l-.66-.66Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.85 3.15 3.45 9.45l6.85 3.1 3.1 6.85 7.45-16.25Z"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m10.3 12.55 10.55-9.4"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GalleryFrameIcon({ filled }) {
  if (filled) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.5 3.25A2.25 2.25 0 0 0 3.25 5.5v13A2.25 2.25 0 0 0 5.5 20.75h13a2.25 2.25 0 0 0 2.25-2.25v-13A2.25 2.25 0 0 0 18.5 3.25h-13Zm3.35 5.35a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Zm10.02 7.25-3.78-4.4a1.1 1.1 0 0 0-1.66-.02l-2.94 3.26-1.56-1.56a1.05 1.05 0 0 0-1.48 0L5.3 15.6v2.15c0 .41.34.75.75.75h11.9c.41 0 .75-.34.75-.75v-1.64l.17-.26Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.8" width="17" height="16.4" rx="3" stroke="currentColor" strokeWidth="1.95" />
      <circle cx="8.75" cy="8.75" r="1.45" fill="currentColor" />
      <path
        d="m4.2 16.9 4.15-3.95a1 1 0 0 1 1.38 0l1.72 1.65 3.35-3.65a1 1 0 0 1 1.47 0l3.93 4.3"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Neom3DMedallion({ open }) {
  if (open) {
    return (
      <span className="aq-mobile-tab__medallion is-open" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  return (
    <span className="aq-mobile-tab__medallion" aria-hidden="true">
      <img
        src="/assets/neom-icon-n.png"
        alt=""
        width={15}
        height={18}
        decoding="async"
      />
      <span className="aq-mobile-tab__status-dot" />
    </span>
  );
}

/**
 * 3D Floating Liquid-Glass Capsule Mobile Control (<= 768px)
 * Inspired by the modern Instagram / Facebook floating 3D pill bar with
 * a sculpted convex sliding pill cushion and circular brand medallion.
 */
export default function MobileBottomNav({
  pathname = '/',
  mobileOpen = false,
  onToggleMenu,
  onNavigate
}) {
  const isHome = !mobileOpen && pathname === '/';
  const isProducts =
    !mobileOpen &&
    (pathname === '/products' ||
      pathname.startsWith('/products/') ||
      pathname === '/brands' ||
      pathname.startsWith('/brands/'));
  const isEnquire =
    !mobileOpen &&
    (pathname === '/contact' ||
      pathname.startsWith('/contact/') ||
      pathname === '/enquiry' ||
      pathname === '/track-enquiry');
  const isGallery =
    !mobileOpen && (pathname === '/gallery' || pathname.startsWith('/gallery/'));
  const isMenuActive =
    mobileOpen || (!isHome && !isProducts && !isEnquire && !isGallery);

  let activeIdx = 0;
  if (isProducts) activeIdx = 1;
  else if (isEnquire) activeIdx = 2;
  else if (isGallery) activeIdx = 3;
  else if (isMenuActive) activeIdx = 4;

  return (
    <nav className="aq-mobile-tabbar" aria-label="Mobile quick navigation">
      <div
        className="aq-mobile-3ddock"
        style={{ '--dock-idx': activeIdx }}
      >
        {/* Smoothly gliding 3D convex active pill cushion */}
        <span className="aq-mobile-3ddock__glider" aria-hidden="true" />

        {/* 1. Home */}
        <Link
          href="/"
          onClick={onNavigate}
          className={`aq-mobile-tab${isHome ? ' is-active' : ''}`}
          aria-current={isHome ? 'page' : undefined}
        >
          <span className="aq-mobile-tab__icon">
            <HomeIcon filled={isHome} />
          </span>
          <span className="aq-mobile-tab__label">Home</span>
        </Link>

        {/* 2. Products */}
        <Link
          href="/products"
          onClick={onNavigate}
          className={`aq-mobile-tab${isProducts ? ' is-active' : ''}`}
          aria-current={isProducts ? 'page' : undefined}
        >
          <span className="aq-mobile-tab__icon">
            <ProductsShowcaseIcon filled={isProducts} />
          </span>
          <span className="aq-mobile-tab__label">Products</span>
        </Link>

        {/* 3. Enquire (Paper-Plane DM action) */}
        <Link
          href="/contact?category=Project+Supply"
          onClick={onNavigate}
          className={`aq-mobile-tab${isEnquire ? ' is-active' : ''}`}
          aria-current={isEnquire ? 'page' : undefined}
          aria-label="Send project or product enquiry"
        >
          <span className="aq-mobile-tab__icon">
            <PaperPlaneEnquireIcon filled={isEnquire} />
          </span>
          <span className="aq-mobile-tab__label">Enquire</span>
        </Link>

        {/* 4. Gallery */}
        <Link
          href="/gallery"
          onClick={onNavigate}
          className={`aq-mobile-tab${isGallery ? ' is-active' : ''}`}
          aria-current={isGallery ? 'page' : undefined}
        >
          <span className="aq-mobile-tab__icon">
            <GalleryFrameIcon filled={isGallery} />
          </span>
          <span className="aq-mobile-tab__label">Gallery</span>
        </Link>

        {/* 5. 3D NEOM Medallion Hub / Full Menu */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open NEOM menu and quick search'}
          className={`aq-mobile-tab aq-mobile-tab--btn${isMenuActive ? ' is-active' : ''}`}
        >
          <Neom3DMedallion open={mobileOpen} />
          <span className="aq-mobile-tab__label">{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>
    </nav>
  );
}
