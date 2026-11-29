'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronUp, ArrowUpRight, Linkedin } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';

export default function LeadershipShowcaseClient() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="grid-2" style={{ gap: '2rem' }}>
      {LEADERSHIP_PROFILES.map((leader) => {
        const isExpanded = expandedId === leader.id;
        return (
          <article key={leader.id} className="leader-card">
            <div className="leader-portrait">
              <img
                src={leader.photo}
                alt={leader.photoAlt}
                onError={(e) => {
                  if (leader.photoFallback && e.currentTarget.src !== leader.photoFallback) {
                    e.currentTarget.src = leader.photoFallback;
                  }
                }}
              />
            </div>

            <div className="leader-body">
              <span
                className="mono-label"
                style={{ color: 'var(--gold-600)', marginBottom: '0.35rem' }}
              >
                {leader.role}
              </span>
              <h3 className="font-serif" style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }}>
                {leader.name}
              </h3>
              <p
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: 'var(--forest-900)',
                  margin: '0 0 1rem'
                }}
              >
                {leader.focus}
              </p>

              <p className="body-muted" style={{ margin: '0 0 1.15rem', fontSize: '0.93rem' }}>
                {leader.overviewBio}
              </p>

              {/* Key Responsibilities Preview / Expandable Full Profile */}
              <div
                style={{
                  borderTop: '1px solid var(--ivory-200)',
                  paddingTop: '1rem',
                  marginTop: 'auto'
                }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : leader.id)}
                  aria-expanded={isExpanded}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'none',
                    border: 'none',
                    padding: '0.25rem 0',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.86rem',
                    color: 'var(--forest-900)'
                  }}
                >
                  <span>
                    {isExpanded ? 'Hide Expanded Profile & Responsibilities' : 'View Responsibilities & Background'}
                  </span>
                  {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                </button>

                {isExpanded && (
                  <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
                    {leader.biographyParagraphs.slice(1).map((p, idx) => (
                      <p key={idx} className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                        {p}
                      </p>
                    ))}

                    <div>
                      <span
                        className="mono-label"
                        style={{
                          color: 'var(--gold-600)',
                          display: 'block',
                          marginBottom: '0.55rem'
                        }}
                      >
                        Core Responsibilities
                      </span>
                      <ul className="check-list">
                        {(leader.responsibilityList || []).map((item) => (
                          <li key={item} style={{ fontSize: '0.86rem' }}>
                            <span className="check-list-dot" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {leader.backgroundSummary && (
                      <div
                        style={{
                          backgroundColor: 'var(--ivory-50)',
                          border: '1px solid var(--ivory-200)',
                          padding: '0.9rem 1rem',
                          borderRadius: '2px'
                        }}
                      >
                        <span
                          className="mono-label"
                          style={{
                            color: 'var(--gold-600)',
                            display: 'block',
                            marginBottom: '0.35rem',
                            fontSize: '0.68rem'
                          }}
                        >
                          Background
                        </span>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--charcoal-700)' }}>
                          {leader.backgroundSummary}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginTop: '1rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--ivory-200)'
                  }}
                >
                  <Link
                    href={leader.profileHref}
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: 'var(--forest-900)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    Full Executive Profile <ArrowUpRight size={14} />
                  </Link>
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.8rem',
                        color: 'var(--charcoal-600)'
                      }}
                    >
                      <Linkedin size={14} /> LinkedIn
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
