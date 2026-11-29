'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY_INFO, MAIN_NAVIGATION } from '@/lib/neom-data';

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link href="/" className="nav-brand" aria-label="NEOM Panels Home">
            <img
              src={COMPANY_INFO.logo}
              alt="NEOM Panels"
              width={176}
              height={44}
            />
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link${isActive(item.href) ? ' active' : ''}`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <Link href="/contact" className="btn btn-primary btn-sm nav-cta-desktop">
              Enquire Now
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

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {MAIN_NAVIGATION.map((item) => (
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

          <div style={{ marginTop: '2rem', display: 'grid', gap: '0.85rem' }}>
            <Link
              href="/contact"
              className="btn btn-primary"
              onClick={() => setMobileOpen(false)}
            >
              Contact NEOM Panels
              <ArrowUpRight size={16} />
            </Link>
            <a href={COMPANY_INFO.phoneHref} className="btn btn-outline">
              <Phone size={15} />
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
