'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Search,
  Sparkles
} from 'lucide-react';
import { COMPANY_INFO, getWhatsAppHref } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';
import { WhatsAppIcon } from '@/components/BrandIcons';
import SiteSearchModal from '@/components/SiteSearchModal';
import MobileBottomNav from '@/components/MobileBottomNav';

const NAV_GROUPS = {
  products: {
    label: 'Products',
    href: '/products',
    matchPaths: ['/products', '/brands'],
    items: [
      { title: 'All Panel Solutions', sub: 'Complete engineered wood portfolio', href: '/products' },
      { title: 'ZEN WOOD ULTRA (Marine BWP)', sub: 'IS 710 – BWP premium marine-grade plywood', href: '/products/zen-wood-ultra-marine-plywood' },
      { title: 'Pre-Laminated Particle Board', sub: 'Factory decorative laminate board for modular furniture', href: '/products/pre-laminated-particle-board' },
      { title: 'Film Face Shuttering Plywood', sub: 'Phenolic Film (PF) concrete formwork · 12/16/18 mm', href: '/products/film-face-shuttering-plywood' },
      { title: 'Commercial Plywood', sub: 'Furniture, cabinetry & interior joinery', href: '/products/commercial-plywood' },
      { title: 'Hardwood Panels', sub: 'Dense hardwood core & selected veneers', href: '/products/hardwood-panels' },
      { title: 'NEOM Packing Grade Plywood', sub: 'Industrial crates, boxes & skids', href: '/products/neom-packing-grade-plywood' },
      { title: 'STARWOOD Collection', sub: 'SELECT · SIGNATURE · SUPREME', href: '/products#starwood' }
    ]
  },
  resources: {
    label: 'Resources',
    href: '/materials-intelligence',
    matchPaths: ['/materials-intelligence', '/blog', '/resources'],
    items: [
      { title: 'Materials Intelligence', sub: 'Visual plywood guide, room matcher & quality checks', href: '/materials-intelligence' },
      { title: 'Blog & Buyer Guides', sub: 'Plain-English homeowner & technical articles', href: '/blog' },
      { title: 'Technical Datasheets', sub: 'Request product sheets & material swatches', href: '/resources' },
      { title: 'Track Enquiry', sub: 'Check status of your enquiry or datasheet request', href: '/track-enquiry' }
    ]
  },
  about: {
    label: 'About',
    href: '/about',
    matchPaths: ['/about', '/leadership', '/team', '/partnerships', '/governance'],
    items: [
      { title: 'About NEOM Panels', sub: 'Company overview, vision, mission & 7 values', href: '/about' },
      { title: 'Events & Media Gallery', sub: 'Central University of Kerala conference & archive', href: '/gallery' },
      { title: 'Sustainability & Craft', sub: 'Interactive yield explorer, 5-stage craft & UN SDGs', href: '/sustainability' },
      { title: 'Management & Leadership', sub: 'Executive leadership team, roles & governance', href: '/leadership' },
      { title: 'Manufacturing & Capabilities', sub: 'Pressing hall, quality process & 6 capabilities', href: '/about#manufacturing' },
      { title: 'Partnerships & Growth', sub: 'Dealer onboarding, 5-phase roadmap & ecosystem', href: '/partnerships' }
    ]
  }
};

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'products' | 'resources' | 'about' | null
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openGroup = (groupKey) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(groupKey);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const onOpenSearch = () => setSearchOpen(true);
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('neom:open-search', onOpenSearch);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('neom:open-search', onOpenSearch);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else if (!searchOpen) {
      document.body.style.overflow = '';
    }
    return () => {
      if (!searchOpen) document.body.style.overflow = '';
    };
  }, [mobileOpen, searchOpen]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isGroupActive = (groupKey) =>
    NAV_GROUPS[groupKey].matchPaths.some((p) => isActive(p));

  const isLightTopRoute =
    pathname === '/privacy' ||
    pathname === '/terms' ||
    pathname === '/site-map' ||
    pathname.startsWith('/previews');
  const isSolid = scrolled || isLightTopRoute;
  // Biosphere dark-glass header keeps luminous dark-bg brand lockup crisp at all scroll states
  const lockupVariant = 'dark';

  const renderDropdownItem = (groupKey) => {
    const group = NAV_GROUPS[groupKey];
    const isOpen = openMenu === groupKey;
    const active = isGroupActive(groupKey);

    return (
      <li
        key={groupKey}
        className="nav-item-wrap"
        style={{ position: 'relative' }}
        onMouseEnter={() => openGroup(groupKey)}
        onMouseLeave={scheduleClose}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center' }}>
          <Link
            href={group.href}
            className={`intl-nav__link${active ? ' active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onFocus={() => openGroup(groupKey)}
          >
            {group.label}
          </Link>
          <button
            type="button"
            aria-label={`Toggle ${group.label} menu`}
            aria-expanded={isOpen}
            onClick={(e) => {
              e.stopPropagation();
              if (isOpen) {
                setOpenMenu(null);
              } else {
                openGroup(groupKey);
              }
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: '0.3rem 0.3rem 0.3rem 0',
              marginLeft: '-0.35rem',
              cursor: 'pointer',
              color: 'inherit',
              display: 'inline-flex',
              alignItems: 'center',
              opacity: 0.82
            }}
          >
            <ChevronDown
              size={14}
              style={{
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 180ms ease'
              }}
            />
          </button>
        </div>

        {isOpen && (
          <div
            className="intl-dropdown"
            role="menu"
            onMouseEnter={() => openGroup(groupKey)}
            onMouseLeave={scheduleClose}
          >
            {group.items.map((sub) => (
              <Link
                key={sub.href + sub.title}
                href={sub.href}
                role="menuitem"
                className="intl-dropdown-link"
                onClick={() => setOpenMenu(null)}
              >
                <span className="intl-dropdown-title">{sub.title}</span>
                <span className="intl-dropdown-sub">{sub.sub}</span>
              </Link>
            ))}
          </div>
        )}
      </li>
    );
  };

  return (
    <>
      <header
        className={`intl-header ${isSolid && !mobileOpen ? 'is-solid' : 'is-transparent'}`}
      >
        <div className="container intl-header__inner">
          <BrandLockup variant={lockupVariant} compact />

          <nav ref={navRef} aria-label="Primary Navigation" className="primary-nav-wrap">
            <ul className="intl-nav">
              {renderDropdownItem('products')}

              <li className="nav-item-wrap">
                <Link
                  href="/industries"
                  className={`intl-nav__link${isActive('/industries') ? ' active' : ''}`}
                  aria-current={isActive('/industries') ? 'page' : undefined}
                >
                  Industries
                </Link>
              </li>

              <li className="nav-item-wrap">
                <Link
                  href="/sustainability"
                  className={`intl-nav__link${isActive('/sustainability') || isActive('/responsibility') ? ' active' : ''}`}
                  aria-current={isActive('/sustainability') ? 'page' : undefined}
                >
                  Sustainability
                </Link>
              </li>

              <li className="nav-item-wrap">
                <Link
                  href="/gallery"
                  className={`intl-nav__link${isActive('/gallery') ? ' active' : ''}`}
                  aria-current={isActive('/gallery') ? 'page' : undefined}
                >
                  Gallery
                </Link>
              </li>

              {renderDropdownItem('resources')}
              {renderDropdownItem('about')}

              <li className="nav-item-wrap">
                <Link
                  href="/contact"
                  className={`intl-nav__link${isActive('/contact') ? ' active' : ''}`}
                  aria-current={isActive('/contact') ? 'page' : undefined}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="intl-header__actions">
            <button
              type="button"
              className="intl-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website (Command K)"
              title="Search NEOM Panels (⌘K)"
            >
              <Search size={16} className="intl-search-icon" aria-hidden="true" />
              <span className="intl-search-placeholder">Search panels, guides…</span>
              <kbd className="intl-search-kbd">⌘K</kbd>
            </button>

            {/* Mobile-Only (< 768px) 44x44 Brand Logo Actions — Zero Text Clutter, Zero Floating Overlap */}
            <button
              type="button"
              className="mapp-header-icon-btn mapp-header-icon-btn--ai"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('neom:open-assistant'));
                }
              }}
              aria-label="Open NEOM AI Assistant (English, Hindi, Malayalam)"
              title="NEOM AI Assistant"
            >
              <Sparkles size={18} aria-hidden="true" />
            </button>

            <a
              href={getWhatsAppHref('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="mapp-header-icon-btn mapp-header-icon-btn--wa"
              aria-label="Chat on WhatsApp"
              title="WhatsApp NEOM Panels"
            >
              <WhatsAppIcon size={19} />
            </a>

            <Link
              href="/contact?category=Project+Supply"
              className="intl-header__cta nav-cta-desktop"
            >
              Enquire

            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Categorized Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <button
            type="button"
            className="mobile-search-bar"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
          >
            <Search size={16} aria-hidden="true" />
            <span>Search products, guides, leadership...</span>
          </button>

          <div className="mobile-drawer-group-label">Products &amp; Industries</div>

          <Link
            href="/products"
            className={`mobile-drawer-link${isActive('/products') ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Products &amp; Panel Solutions</span>

          </Link>

          <div className="mobile-subchips" aria-label="Direct product shortcuts">
            <Link href="/products/zen-wood-ultra-marine-plywood" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              ZEN WOOD ULTRA (BWP)
            </Link>
            <Link href="/products/pre-laminated-particle-board" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              Pre-Lam Particle Board
            </Link>
            <Link href="/products/film-face-shuttering-plywood" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              Shuttering Plywood
            </Link>
            <Link href="/products/commercial-plywood" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              Commercial Plywood
            </Link>
            <Link href="/products/hardwood-panels" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              Hardwood Panels
            </Link>
            <Link href="/products/neom-packing-grade-plywood" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              Packing Grade
            </Link>
            <Link href="/products#starwood" className="mobile-subchip" onClick={() => setMobileOpen(false)}>
              STARWOOD
            </Link>
          </div>

          <Link
            href="/industries"
            className={`mobile-drawer-link${isActive('/industries') ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Industries &amp; Applications</span>
          </Link>

          <Link
            href="/sustainability"
            className={`mobile-drawer-link${isActive('/sustainability') || isActive('/responsibility') ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Sustainability &amp; Craft</span>
          </Link>

          <div className="mobile-drawer-group-label">Resources &amp; Guides</div>

          {NAV_GROUPS.resources.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-drawer-link${isActive(item.href) ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.title}</span>

            </Link>
          ))}

          <div className="mobile-drawer-group-label">About NEOM Panels</div>

          {NAV_GROUPS.about.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-drawer-link${isActive(item.href) ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.title}</span>

            </Link>
          ))}

          <Link
            href="/contact"
            className={`mobile-drawer-link${isActive('/contact') ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Contact Desk</span>

          </Link>

          <div style={{ display: 'grid', gap: '0.75rem', marginTop: '2rem' }}>
            <Link
              href="/contact?category=Project+Supply"
              className="btn btn-light"
              style={{ width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              Start Project Enquiry

            </Link>
            <a href={COMPANY_INFO.phoneHref} className="btn btn-outline-light" style={{ width: '100%' }}>
              <Phone size={15} />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      {/* Instagram / Facebook-Style Mobile Bottom Tab Navigation Bar (<= 768px) */}
      <MobileBottomNav
        pathname={pathname}
        mobileOpen={mobileOpen}
        onToggleMenu={() => setMobileOpen((v) => !v)}
        onNavigate={() => setMobileOpen(false)}
      />

      {/* Global Site-Wide Instant Search Modal */}
      <SiteSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
