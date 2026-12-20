'use client';

import { useState } from 'react';
import { ECOSYSTEM_STAKEHOLDERS } from '@/lib/neom-data';

const GROUP_COLORS = {
  'Supply & Production': '#C7A86F',
  'Channel & Trade': '#82B99B',
  'Build & Projects': '#D9C296',
  'Design & Spec': '#A2CEB5',
  Fabrication: '#B39054',
  'Global Outlook': '#7FB296'
};

export default function EcosystemDiagram() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="ecosystem-wrap">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr)',
          gap: '2.25rem'
        }}
      >
        {/* Top architectural hub header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            paddingBottom: '1.75rem',
            borderBottom: '1px solid rgba(255,255,255,0.14)'
          }}
        >
          <div>
            <span
              className="mono-label"
              style={{ color: 'var(--gold-400)', display: 'block', marginBottom: '0.4rem' }}
            >
              Interconnected Value Chain Architecture
            </span>
            <h3
              className="font-serif"
              style={{ margin: 0, fontSize: '1.65rem', color: 'var(--white)' }}
            >
              NEOM Panels Ecosystem Core
            </h3>
          </div>
          <p
            style={{
              margin: 0,
              maxWidth: 460,
              fontSize: '0.9rem',
              color: 'rgba(250,248,244,0.74)'
            }}
          >
            Rather than operating as a simple seller-to-buyer trader, NEOM Panels integrates
            material knowledge, manufacturing capability and commercial supply across ten industry
            stakeholder groups.
          </p>
        </div>

        {/* Visual Radial-to-Grid Architectural Diagram */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
            gap: '1rem'
          }}
        >
          {ECOSYSTEM_STAKEHOLDERS.map((node, idx) => {
            const isActive = activeId === node.id;
            const accent = GROUP_COLORS[node.group] || '#C7A86F';
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(node.id)}
                onBlur={() => setActiveId(null)}
                style={{
                  textAlign: 'left',
                  padding: '1.25rem 1.25rem',
                  backgroundColor: isActive
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(255, 255, 255, 0.035)',
                  border: `1px solid ${isActive ? accent : 'rgba(255, 255, 255, 0.13)'}`,
                  borderTop: `2px solid ${accent}`,
                  borderRadius: '2px',
                  color: 'var(--white)',
                  cursor: 'default',
                  transition: 'all 200ms ease'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.6rem'
                  }}
                >
                  <span
                    className="mono-label"
                    style={{ fontSize: '0.66rem', color: accent }}
                  >
                    {node.group}
                  </span>
                  <span
                    className="mono-label"
                    style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.4)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    color: 'var(--white)'
                  }}
                >
                  {node.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom connecting line */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1.25rem',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            fontSize: '0.82rem',
            color: 'rgba(250,248,244,0.7)'
          }}
        >
          <span>
            <strong style={{ color: 'var(--gold-400)' }}>Core Drivers:</strong> Research &amp;
            Material Intelligence · Product Engineering · Manufacturing Alignment · Commercial
            Accountability
          </span>
          <span className="mono-label" style={{ color: 'var(--gold-400)' }}>
            MATERIAL PRECISION · GLOBAL OUTLOOK
          </span>
        </div>
      </div>
    </div>
  );
}
