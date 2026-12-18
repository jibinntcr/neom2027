'use client';

import Link from 'next/link';

function HomeIcon({ filled }) {
  if (filled) {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11.3 2.82a1.1 1.1 0 0 1 1.4 0l8 6.67c.25.21.4.52.4.85V20a1.5 1.5 0 0 1-1.5 1.5h-4.85a.75.75 0 0 1-.75-.75v-5.25a2 2 0 0 0-4 0v5.25a.75.75 0 0 1-.75.75H4.4A1.5 1.5 0 0 1 2.9 20v-9.66c0-.33.15-.64.4-.85l8-6.67Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.6 10.2 12 3.2l8.4 7v9.55a1.25 1.25 0 0 1-1.25 1.25h-4.4v-5.25a2.75 2.75 0 0 0-5.5 0V21h-4.4A1.25 1.25 0 0 1 3.6 19.75V10.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProductsGridIcon({ filled }) {
  if (filled) {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2.2" fill="currentColor" />
        <rect x="13" y="3" width="8" height="8" rx="2.2" fill="currentColor" />
        <rect x="3" y="13" width="8" height="8" rx="2.2" fill="currentColor" />
        <rect x="13" y="13" width="8" height="8" rx="2.2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CenterEnquirePlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5.25v13.5M5.25 12h13.5"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GalleryFrameIcon({ filled }) {
  if (filled) {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.25 3.5A2.25 2.25 0 0 0 3 5.75v12.5A2.25 2.25 0 0 0 5.25 20.5h13.5A2.25 2.25 0 0 0 21 18.25V5.75A2.25 2.25 0 0 0 18.75 3.5H5.25Zm3.5 5.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9.97 7.12-3.72-4.34a1.1 1.1 0 0 0-1.65-.02l-2.92 3.24-1.56-1.56a1.05 1.05 0 0 0-1.48 0L5.1 15.48v2.27c0 .41.34.75.75.75h12.3a.75.75 0 0 0 .75-.75v-1.62l-.18-.26Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="16" rx="2.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="8.75" cy="8.75" r="1.4" fill="currentColor" />
      <path
        d="m4.2 16.8 4.1-3.9a1 1 0 0 1 1.38 0l1.72 1.65 3.35-3.65a1 1 0 0 1 1.47 0l3.98 4.35"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuExploreIcon({ open, filled }) {
  if (open) {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (filled) {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="currentColor" />
        <path
          d="m14.9 9.1-1.6 4.2-4.2 1.6 1.6-4.2 4.2-1.6Z"
          fill="#041914"
          stroke="#041914"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m15.2 8.8-1.75 4.65L8.8 15.2l1.75-4.65L15.2 8.8Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Instagram / Facebook-inspired sticky Mobile Bottom Navigation Bar (<= 768px).
 * Provides 1-thumb access to Home, Products, Enquire (+), Gallery, and Explore/Menu.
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
  const isExploreRoute =
    !isHome && !isProducts && !isEnquire && !isGallery;
  const isMenuActive = mobileOpen || isExploreRoute;

  return (
    <nav className="aq-mobile-tabbar" aria-label="Mobile quick navigation">
      <div className="aq-mobile-tabbar__inner">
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
            <ProductsGridIcon filled={isProducts} />
          </span>
          <span className="aq-mobile-tab__label">Products</span>
        </Link>

        {/* 3. Center Signature [+] Action -> Enquire */}
        <Link
          href="/contact?category=Project+Supply"
          onClick={onNavigate}
          className={`aq-mobile-tab aq-mobile-tab--center${isEnquire ? ' is-active' : ''}`}
          aria-current={isEnquire ? 'page' : undefined}
          aria-label="Start Project or Product Enquiry"
        >
          <span className="aq-mobile-tab__plus-box">
            <CenterEnquirePlusIcon />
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

        {/* 5. Explore / Full Menu Drawer */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open full navigation menu'}
          className={`aq-mobile-tab aq-mobile-tab--btn${isMenuActive ? ' is-active' : ''}`}
        >
          <span className="aq-mobile-tab__icon">
            <MenuExploreIcon open={mobileOpen} filled={isExploreRoute} />
          </span>
          <span className="aq-mobile-tab__label">{mobileOpen ? 'Close' : 'Explore'}</span>
        </button>
      </div>
    </nav>
  );
}
