'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronUp, Linkedin, ArrowUpRight } from 'lucide-react';
import { LEADERSHIP_PROFILES } from '@/lib/leadership-data';

export default function LeadershipShowcaseClient() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className={`aq-leaders-grid${expandedId ? ' has-expanded' : ''}`}>
      {LEADERSHIP_PROFILES.map((leader, idx) => {
        const isExpanded = expandedId === leader.id;
        return (
          <article key={leader.id} className={`leader-card aq-leader-card${isExpanded ? ' is-expanded' : ''}`}>
            <div className="leader-portrait aq-leader-card__portrait">
              <img
                src={leader.photo}
                alt={leader.photoAlt}
                loading="eager"
                decoding="async"
                onError={(e) => {
                  if (leader.photoFallback && e.currentTarget.src !== leader.photoFallback) {
                    e.currentTarget.src = leader.photoFallback;
                  }
                }}
              />
              <span className="aq-plate-tag">EXEC 0{idx + 1}</span>
            </div>

            <div className="leader-body aq-leader-card__body">
              <div className="aq-leader-card__head">
                <span className="aq-leader-card__role">
                  {leader.role}
                </span>
                <h3 className="aq-leader-card__name">
                  {leader.name}
                </h3>
                <p className="aq-leader-card__focus">
                  {leader.focus}
                </p>
              </div>

              <p className="body-muted aq-leader-card__bio">
                {leader.overviewBio}
              </p>

              <div className="aq-leader-card__drawer-wrap">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : leader.id)}
                  aria-expanded={isExpanded}
                  className="aq-leader-card__toggle"
                >
                  <span className="mapp-hide-mobile">
                    {isExpanded ? 'Hide Responsibilities & Background' : 'Inspect Responsibilities & Background'}
                  </span>
                  <span className="mapp-only-mobile">
                    {isExpanded ? 'Show Less' : 'Role & Bio Details'}
                  </span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {isExpanded && (
                  <div className="aq-leader-card__expanded">
                    {leader.biographyParagraphs.slice(1).map((p, pIdx) => (
                      <p key={pIdx} className="body-muted" style={{ margin: 0, fontSize: '0.88rem' }}>
                        {p}
                      </p>
                    ))}

                    <div>
                      <span className="aq-micro-forest" style={{ marginBottom: '0.5rem' }}>
                        CORE RESPONSIBILITIES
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
                      <div className="aq-leader-card__bg-note">
                        <span className="aq-micro-forest" style={{ marginBottom: '0.3rem', fontSize: '0.66rem' }}>
                          BACKGROUND
                        </span>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--neom-ink)' }}>
                          {leader.backgroundSummary}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="aq-leader-card__footer">
                  <Link href={leader.profileHref} className="aq-line-btn aq-leader-card__profile-link">
                    <span>Full Profile</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="aq-leader-card__linkedin"
                    >
                      <Linkedin size={16} />
                      <span className="mapp-hide-mobile">LinkedIn</span>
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
