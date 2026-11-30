'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import SampleDatasheetModal from '@/components/SampleDatasheetModal';

export default function ProductDetailGalleryClient({ productName, frames = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const current = frames[activeIdx] || frames[0];

  return (
    <>
      <div>
        {current && (
          <figure className="doc-figure" style={{ marginBottom: '0.75rem' }}>
            <div
              style={{
                position: 'relative',
                aspectRatio: '4 / 3',
                backgroundColor: 'var(--neom-color-ivory-muted)'
              }}
            >
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={960}
                height={720}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              {current.badge && (
                <span
                  style={{
                    position: 'absolute',
                    left: 12,
                    bottom: 12,
                    backgroundColor: 'rgba(11, 33, 25, 0.88)',
                    color: 'var(--neom-color-paper)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    padding: '0.24rem 0.55rem',
                    borderRadius: 2
                  }}
                >
                  {current.badge}
                </span>
              )}
            </div>
            <figcaption className="doc-figure-caption">
              <strong>{current.role}:</strong> {current.caption}
            </figcaption>
          </figure>
        )}

        {/* Face · Exposed Edge · Application Thumbnail Selector */}
        {frames.length > 1 && (
          <div
            role="tablist"
            aria-label={`${productName} material views`}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${frames.length}, minmax(0, 1fr))`,
              gap: '0.6rem',
              marginBottom: '1rem'
            }}
          >
            {frames.map((frame, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={frame.role}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    background: 'var(--neom-color-white)',
                    border: selected
                      ? '2px solid var(--neom-color-brass-accent)'
                      : '1px solid var(--neom-color-rule-graphite)',
                    borderRadius: 3,
                    padding: '0.4rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <img
                    src={frame.src}
                    alt=""
                    aria-hidden="true"
                    width={280}
                    height={180}
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      objectFit: 'cover',
                      borderRadius: 2,
                      marginBottom: '0.35rem'
                    }}
                  />
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: selected ? 'var(--neom-color-forest)' : 'var(--neom-color-ink)'
                    }}
                  >
                    {frame.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="btn btn-outline"
          style={{ width: '100%' }}
        >
          <FileText size={15} />
          Request Technical Datasheet or Sample Swatch
        </button>
      </div>

      {modalOpen && (
        <SampleDatasheetModal
          productTitle={productName}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}
