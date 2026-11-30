'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown, ArrowUpRight, Search } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/neom-data';
import BrandLockup from '@/components/BrandLockup';

const PRODUCT_QUICK_LINKS = [
  { title: 'All Panel Solutions', sub: 'Browse full material catalogue', href: '/products' },
  { title: 'Commercial Plywood', sub: 'Furniture, cabinetry & interior joinery', href: '/products/commercial-plywood' },
  { title: 'Hardwood Panels', sub: 'Dense hardwood core & selected veneers', href: '/products/hardwood-panels' },
  { title: 'NEOM Packing Grade Plywood', sub: 'Industrial crates, boxes & skids', href: '/products/neom-packing-grade-plywood' },
  { title: 'STARWOOD Tiers', sub: 'SELECT · SIGNATURE · SUPREME', href: '/products#starwood' },
  { title: 'Engineered Panel Development', sub: 'Custom & contract panel programs', href: '/products#engineered-panel-development' }
];

const SECONDARY_DESTINATIONS = [
  { label: 'About', href: '/about' },
  { label: 'Materials Intelligence', href: '/materials-intelligence' },
  { label: 'Partnerships', href: '/partnerships' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Track Enquiry', href: '/track-enquiry' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProductsOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Secondary Navigation Bar: Lower-frequency corporate & knowledge destinations */}
      <div className="secondary-topbar">
        <div className="container secondary-topbar-inner">
          <span>NEOM Panels Pvt. Ltd. · Engineered Wood &amp; Panel Materials · India</span>
          <nav aria-label="Secondary Navigation">
            <ul className="secondary-nav-list">
              {SECONDARY_DESTINATIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`secondary-nav-link${isActive(item.href) ? ' active' : ''}`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label === 'Track Enquiry' && <Search size={12} aria-hidden="true" />}
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={COMPANY_INFO.phoneHref} className="secondary-nav-link">
                  <Phone size={12} aria-hidden="true" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Primary Buyer-Priority Sticky Header */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <BrandLockup variant="light" compact />

          <nav aria-label="Primary Buyer Navigation" className="primary-nav-wrap">
            <ul className="nav-links">
              <li
                ref={dropdownRef}
                className="nav-item-wrap"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <Link
                    href="/products"
                    className={`nav-link nav-link--priority${isActive('/products') ? ' active' : ''}`}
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
                      padding: '0.4rem 0.35rem 0.4rem 0',
                      marginLeft: '-0.35rem',
                      cursor: 'pointer',
                      color: 'var(--neom-color-ink)',
                      display: 'inline-flex',
                      alignItems: 'center'
                    }}
                  >
                    <ChevronDown size={15} />
                  </button>
                </div>

                {productsOpen && (
                  <div className="nav-dropdown" role="menu">
                    {PRODUCT_QUICK_LINKS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="nav-dropdown-link"
                        onClick={() => setProductsOpen(false)}
                      >
                        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--neom-color-ink)' }}>
                          {sub.title}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--neom-color-text-secondary)', marginTop: 2 }}>
                          {sub.sub}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>

              <li className="nav-item-wrap">
                <Link
                  href="/industries"
                  className={`nav-link nav-link--priority${isActive('/industries') ? ' active' : ''}`}
                  aria-current={isActive('/industries') ? 'page' : undefined}
                >
                  Industries
                </Link>
              </li>

              <li className="nav-item-wrap">
                <Link
                  href="/industries#project-supply"
                  className="nav-link"
                >
                  Project Supply
                </Link>
              </li>

              <li className="nav-item-wrap">
                <Link
                  href="/materials-intelligence"
                  className={`nav-link${isActive('/materials-intelligence') ? ' active' : ''}`}
                  aria-current={isActive('/materials-intelligence') ? 'page' : undefined}
                >
                  Materials Intelligence
                </Link>
              </li>

              <li className="nav-item-wrap">
                <Link
                  href="/about"
                  className={`nav-link${isActive('/about') ? ' active' : ''}`}
                  aria-current={isActive('/about') ? 'page' : undefined}
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <Link
              href="/contact?category=Project+Supply"
              className="btn btn-primary btn-sm nav-cta-desktop"
            >
              Project Enquiry
              <ArrowUpRight size={15} />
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

      {/* Tap-Operated Mobile Drawer: Products & Industries directly in Level 1 */}
      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer-group-label">Primary Destinations</div>

          <Link
            href="/products"
            className={`mobile-drawer-link${isActive('/products') ? ' active' : ''}`}
            aria-current={isActive('/products') ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
          >
            <span>Products &amp; Panel Solutions</span>
            <ArrowUpRight size={17} />
          </Link>

          <div className="mobile-subchips" aria-label="Direct product category shortcuts">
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
            aria-current={isActive('/industries') ? 'page' : undefined}
            onClick={() => setMobileOpen(false)}
          >
            <span>Industries &amp; Applications</span>
            <ArrowUpRight size={17} />
          </Link>

          <Link
            href="/industries#project-supply"
            className="mobile-drawer-link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Project Supply &amp; Procurement</span>
            <ArrowUpRight size={17} />
          </Link>

          <div style={{ margin: '1rem 0 0.5rem' }}>
            <Link
              href="/contact?category=Project+Supply"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => setMobileOpen(false)}
            >
              Project Enquiry
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mobile-drawer-group-label">Company, Knowledge &amp; Support</div>

          {SECONDARY_DESTINATIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-drawer-link${isActive(item.href) ? ' active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}

          <div style={{ marginTop: '1.25rem' }}>
            <a href={COMPANY_INFO.phoneHref} className="btn btn-outline" style={{ width: '100%' }}>
              <Phone size={15} />
              Call {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
