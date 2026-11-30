'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown, ArrowUpRight, Search } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';
import SiteSearchModal from '@/components/SiteSearchModal';

const PRODUCT_QUICK_LINKS = [
  { title: 'All Panel Solutions', sub: 'Complete engineered wood portfolio', href: '/products' },
  { title: 'Commercial Plywood', sub: 'Furniture, cabinetry & interior joinery', href: '/products/commercial-plywood' },
  { title: 'Hardwood Panels', sub: 'Dense hardwood core & selected veneers', href: '/products/hardwood-panels' },
  { title: 'NEOM Packing Grade Plywood', sub: 'Industrial crates, boxes & skids', href: '/products/neom-packing-grade-plywood' },
  { title: 'STARWOOD Collection', sub: 'SELECT · SIGNATURE · SUPREME', href: '/products#starwood' },
  { title: 'Engineered Panel Development', sub: 'Custom & contract manufacturing', href: '/products#engineered-panel-development' }
];

const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Industries', href: '/industries' },
  { label: 'Intelligence', href: '/materials-intelligence' },
  { label: 'Partnerships', href: '/partnerships' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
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
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProductsOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        setProductsOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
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

  const isLightTopRoute =
    pathname === '/privacy' ||
    pathname === '/terms' ||
    pathname === '/site-map' ||
    pathname.startsWith('/previews');
  const isSolid = scrolled || isLightTopRoute;
  const lockupVariant = mobileOpen || !isSolid ? 'dark' : 'light';

  return (
    <>
      <header
        className={`intl-header ${isSolid && !mobileOpen ? 'is-solid' : 'is-transparent'}`}
      >
        <div className="container intl-header__inner">
          <BrandLockup variant={lockupVariant} compact />

          <nav aria-label="Primary Navigation" className="primary-nav-wrap">
            <ul className="intl-nav">
              <li
                ref={dropdownRef}
                className="nav-item-wrap"
                style={{ position: 'relative' }}
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <Link
                    href="/products"
                    className={`intl-nav__link${isActive('/products') ? ' active' : ''}`}
                    aria-current={isActive('/products') ? 'page' : undefined}
                  >
                    Products
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle product categories menu"
                    aria-expanded={productsOpen}
                    onClick={() => setProductsOpen((v) => !v)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: '0.25rem 0.25rem 0.25rem 0',
                      marginLeft: '-0.35rem',
                      cursor: 'pointer',
                      color: 'inherit',
                      display: 'inline-flex',
                      alignItems: 'center',
                      opacity: 0.8
                    }}
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>

                {productsOpen && (
                  <div className="intl-dropdown" role="menu">
                    {PRODUCT_QUICK_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="intl-dropdown-link"
                        onClick={() => setProductsOpen(false)}
                      >
                        <span className="intl-dropdown-title">{sub.title}</span>
                        <span className="intl-dropdown-sub">{sub.sub}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>

              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="nav-item-wrap">
                  <Link
                    href={item.href}
                    className={`intl-nav__link${isActive(item.href) ? ' active' : ''}`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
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
              <Search size={15} aria-hidden="true" />
              <span className="intl-search-kbd">⌘K</span>
            </button>

            <Link
              href="/contact?category=Project+Supply"
              className="intl-header__cta nav-cta-desktop"
            >
              Enquire
              <ArrowUpRight size={14} />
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

      {/* Full-Screen Obsidian Architectural Mobile Drawer */}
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

          <div className="mobile-drawer-group-label">Panel Portfolio</div>

          <Link
            href="/products"
            className={`mobile-drawer-link${isActive('/products') ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Products &amp; Panel Solutions</span>
            <ArrowUpRight size={18} />
          </Link>

          <div className="mobile-subchips" aria-label="Direct product shortcuts">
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

          <div className="mobile-drawer-group-label">Explore NEOM Panels</div>

          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-drawer-link${isActive(item.href) ? ' active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={18} />
            </Link>
          ))}

          <Link
            href="/track-enquiry"
            className={`mobile-drawer-link${isActive('/track-enquiry') ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span>Track Enquiry</span>
            <Search size={17} />
          </Link>

          <div style={{ display: 'grid', gap: '0.75rem', marginTop: '2rem' }}>
            <Link
              href="/contact?category=Project+Supply"
              className="btn btn-light"
              style={{ width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              Start Project Enquiry
              <ArrowUpRight size={15} />
            </Link>
            <a href={COMPANY_INFO.phoneHref} className="btn btn-outline-light" style={{ width: '100%' }}>
              <Phone size={15} />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}

      {/* Global Site-Wide Instant Search Modal */}
      <SiteSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
