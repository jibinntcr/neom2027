'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { KNOWLEDGE_CATEGORIES } from '@/lib/neom-data';

export default function KnowledgeCentreClient({
  posts = [],
  baseHref = '/materials-intelligence'
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const availableCategories = useMemo(() => {
    const present = new Set(posts.map((p) => p.category).filter(Boolean));
    const ordered = KNOWLEDGE_CATEGORIES.filter((c) => present.has(c));
    const extras = [...present].filter((c) => !KNOWLEDGE_CATEGORIES.includes(c));
    return ['All', ...ordered, ...extras];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCat = selectedCategory === 'All' || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      if (!q) return matchCat;
      const hay = [post.title, post.summary, post.category, post.brand, ...(post.seoKeywords || [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return matchCat && hay.includes(q);
    });
  }, [posts, selectedCategory, query]);

  return (
    <div>
      {/* Search + Category Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip-filter${selectedCategory === cat ? ' active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: 260, flex: '0 1 320px' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--charcoal-400)'
            }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search research & guides..."
            aria-label="Search Knowledge Centre articles"
            className="form-input"
            style={{ paddingLeft: '2.35rem', paddingBlock: '0.62rem' }}
          />
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="arch-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
          <p className="body-muted" style={{ margin: '0 0 1rem' }}>
            No published articles match your current filter.
          </p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`${baseHref}/${post.slug}`}
              className="media-card"
            >
              <div className="media-card-img">
                <img src={post.coverImage} alt={post.coverImageAlt || post.title} />
              </div>
              <div className="media-card-body">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.65rem'
                  }}
                >
                  <span className="mono-label" style={{ color: 'var(--gold-600)', fontSize: '0.68rem' }}>
                    {post.category}
                  </span>
                  <span className="mono-label" style={{ color: 'var(--charcoal-400)', fontSize: '0.68rem' }}>
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>
                  {post.title}
                </h3>
                <p className="body-muted" style={{ margin: '0 0 1.2rem', fontSize: '0.88rem', flex: 1 }}>
                  {post.summary}
                </p>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--forest-900)'
                  }}
                >
                  Read Article <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
