'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, X, ArrowUpRight, Loader2 } from 'lucide-react';

const SEARCH_TABS = ['All', 'Products', 'Industries', 'Guides & Blog', 'Leadership', 'Company', 'Pages'];

const QUICK_SUGGESTIONS = [
  'Commercial Plywood',
  'STARWOOD',
  'Packing Grade',
  'MR vs BWR vs BWP',
  'Leadership',
  'Calibrated Plywood'
];

export default function SiteSearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState('All');
  const [results, setResults] = useState([]);
  const [totalIndexed, setTotalIndexed] = useState(0);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set('q', query.trim());
        if (activeType !== 'All') params.set('type', activeType);
        const res = await fetch(`/api/search?${params.toString()}`);
        const data = await res.json();
        if (!cancelled && data.ok) {
          setResults(data.results || []);
          setTotalIndexed(data.totalIndexed || 0);
        }
      } catch (_) {
        // ignore network error
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, query, activeType]);

  if (!open) return null;

  return (
    <div
      className="site-search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search NEOM Panels website"
      onClick={onClose}
    >
      <div className="site-search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="site-search-head">
          <Search size={18} className="site-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, plywood grades, industries, guides, leadership..."
            className="site-search-input"
            aria-label="Search across NEOM Panels"
          />
          {loading && <Loader2 size={16} className="site-search-spin" aria-hidden="true" />}
          <button
            type="button"
            className="site-search-close"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>

        <div className="site-search-tabs" role="tablist" aria-label="Filter search results">
          {SEARCH_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeType === tab}
              onClick={() => setActiveType(tab)}
              className={`site-search-tab${activeType === tab ? ' is-active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {!query.trim() && (
          <div className="site-search-suggestions">
            <span className="mono-label" style={{ color: 'var(--neom-muted)' }}>
              Popular Searches:
            </span>
            <div className="site-search-chips">
              {QUICK_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="site-search-chip"
                  onClick={() => setQuery(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="site-search-results">
          {results.length === 0 && !loading ? (
            <div className="site-search-empty">
              No results found for <strong>&ldquo;{query}&rdquo;</strong>. Try searching for{' '}
              <em>Commercial Plywood</em>, <em>Hardwood</em>, <em>STARWOOD</em>,{' '}
              <em>Packing Grade</em>, or <em>Leadership</em>.
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="site-search-item"
                onClick={onClose}
              >
                <div className="site-search-item__main">
                  <span className="site-search-item__type">{item.type}</span>
                  <span className="site-search-item__title">{item.title}</span>
                  <span className="site-search-item__sub">{item.subtitle}</span>
                </div>
                <ArrowUpRight size={16} className="site-search-item__arrow" aria-hidden="true" />
              </Link>
            ))
          )}
        </div>

        <div className="site-search-footer">
          <span>
            {totalIndexed > 0 ? `${totalIndexed} indexed items across NEOM Panels` : 'Full-site search index'}
          </span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
