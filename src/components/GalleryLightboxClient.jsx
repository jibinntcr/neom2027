'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  Clock,
  Award,
  UserCheck,
  Building2,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import { FEATURED_CONFERENCE_EVENT, ALL_GALLERY_ITEMS } from '@/lib/gallery-data';

const GALLERY_FILTERS = [
  { id: 'all', label: `All Archive (${ALL_GALLERY_ITEMS.length})` },
  { id: 'events', label: `Events & Conferences (${FEATURED_CONFERENCE_EVENT.photos.length})` },
  { id: 'facility', label: 'Manufacturing & Products (4)' }
];

export default function GalleryLightboxClient() {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredItems =
    filter === 'all'
      ? ALL_GALLERY_ITEMS
      : ALL_GALLERY_ITEMS.filter((item) => item.category === filter);

  const openPhotoById = (photoId) => {
    const idx = filteredItems.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setLightboxIdx(idx);
    } else {
      setFilter('all');
      const allIdx = ALL_GALLERY_ITEMS.findIndex((p) => p.id === photoId);
      setLightboxIdx(allIdx >= 0 ? allIdx : 0);
    }
  };

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const goPrev = useCallback(() => {
    setLightboxIdx((cur) => (cur === null ? null : (cur - 1 + filteredItems.length) % filteredItems.length));
  }, [filteredItems.length]);

  const goNext = useCallback(() => {
    setLightboxIdx((cur) => (cur === null ? null : (cur + 1) % filteredItems.length));
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, closeLightbox, goPrev, goNext]);

  const activePhoto = lightboxIdx !== null ? filteredItems[lightboxIdx] : null;
  const ev = FEATURED_CONFERENCE_EVENT;

  return (
    <div className="aq-gallery-wrap">
      {/* =====================================================================
          FEATURED EVENT DOSSIER: CENTRAL UNIVERSITY OF KERALA CONFERENCE
          ===================================================================== */}
      <article className="aq-event-dossier">
        <div className="aq-event-dossier__header">
          <div className="aq-event-dossier__title-col">
            <span className="aq-event-dossier__badge">
              <Award size={13} aria-hidden="true" />
              <span>{ev.badge}</span>
            </span>

            <h2 className="aq-poppins-h2 aq-poppins-h2--light" style={{ marginBottom: '0.45rem' }}>
              {ev.conferenceTitle}
            </h2>

            <p className="aq-event-dossier__session">
              <strong>{ev.sessionTitle}</strong> — <span>{ev.sessionSubtitle}</span>
            </p>

            <p className="aq-light-muted" style={{ margin: '0.85rem 0 0', maxWidth: '68ch' }}>
              {ev.summary}
            </p>
          </div>

          {/* Structured Poster Metadata Ledger */}
          <div className="aq-event-meta-card">
            <div className="aq-event-meta-row">
              <Building2 size={15} aria-hidden="true" />
              <div>
                <span className="aq-event-meta-lbl">HOST &amp; ORGANISER</span>
                <strong>{ev.organiser}</strong>
                <span className="aq-event-meta-sub">{ev.hostInstitution}</span>
              </div>
            </div>

            <div className="aq-event-meta-row">
              <Calendar size={15} aria-hidden="true" />
              <div>
                <span className="aq-event-meta-lbl">CONFERENCE DATE &amp; SESSION</span>
                <strong>{ev.dateDisplay} · {ev.timeDisplay}</strong>
                <span className="aq-event-meta-sub">{ev.conferenceType}</span>
              </div>
            </div>

            <div className="aq-event-meta-row">
              <MapPin size={15} aria-hidden="true" />
              <div>
                <span className="aq-event-meta-lbl">VENUE</span>
                <strong>Central Library Hall</strong>
                <span className="aq-event-meta-sub">Tejaswini Hills, Periye, Kasaragod, Kerala – 671325</span>
              </div>
            </div>

            <div className="aq-event-meta-row">
              <UserCheck size={15} aria-hidden="true" />
              <div>
                <span className="aq-event-meta-lbl">NEOM PANELS PANELLIST</span>
                <strong>
                  <Link href={ev.neomSpeakerHref} className="aq-event-speaker-link">
                    {ev.neomSpeaker} <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </strong>
                <span className="aq-event-meta-sub">{ev.neomSpeakerRole}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Photo Event Bento Grid */}
        <div className="aq-event-photos-grid">
          {ev.photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openPhotoById(photo.id)}
              className={`aq-gallery-card${idx === 0 ? ' aq-gallery-card--lead' : ''}`}
              aria-label={`Open full-size photo: ${photo.title}`}
            >
              <div className="aq-gallery-card__media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={800}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className="aq-gallery-card__scrim" aria-hidden="true" />
                <span className="aq-plate-tag aq-plate-tag--new">{photo.code}</span>
                <span className="aq-gallery-card__zoom" aria-hidden="true">
                  <Maximize2 size={15} />
                </span>
              </div>

              <div className="aq-gallery-card__info">
                <span className="aq-gallery-card__meta">
                  {photo.date} &middot; {photo.location}
                </span>
                <strong className="aq-gallery-card__title">{photo.title}</strong>
                <span className="aq-gallery-card__caption">{photo.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </article>

      {/* =====================================================================
          FILTERABLE VISUAL ARCHIVE (EVENTS + MANUFACTURING & PRODUCTS)
          ===================================================================== */}
      <div id="visual-archive" className="aq-archive-block">
        <div className="aq-archive-bar">
          <div>
            <span className="aq-micro-forest" style={{ marginBottom: '0.25rem' }}>
              COMPLETE VISUAL ARCHIVE
            </span>
            <h3 className="aq-poppins-h3" style={{ margin: 0, color: 'var(--neom-ink)' }}>
              Browse all event moments &amp; facility plates.
            </h3>
          </div>

          <div className="aq-portfolio-filters" role="tablist" aria-label="Filter gallery archive">
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`aq-portfolio-pill${active ? ' is-active' : ''}`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="aq-archive-grid">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="aq-archive-tile aq-paper-card"
              aria-label={`View ${item.title} in lightbox`}
            >
              <div className="aq-archive-tile__media">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={560}
                  loading="lazy"
                  decoding="async"
                />
                <span className="aq-plate-tag">{item.code}</span>
                <span className="aq-gallery-card__zoom" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </div>
              <div className="aq-archive-tile__body">
                <span className="aq-prod-tile__tag">
                  {item.categoryLabel} &middot; {item.date}
                </span>
                <strong className="aq-archive-tile__title">{item.title}</strong>
                <span className="aq-archive-tile__desc">{item.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          FULL-SCREEN BIOSPHERE LIGHTBOX MODAL
          ===================================================================== */}
      {activePhoto && (
        <div
          className="aq-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
        >
          <div className="aq-lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <div className="aq-lightbox__topbar">
              <span className="aq-micro-mint">
                {String(lightboxIdx + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')} &middot; {activePhoto.code} &middot; {activePhoto.location}
              </span>
              <button
                type="button"
                className="aq-lightbox__close"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
              >
                <X size={20} />
              </button>
            </div>

            <div className="aq-lightbox__stage">
              <button
                type="button"
                className="aq-lightbox__nav aq-lightbox__nav--prev"
                onClick={goPrev}
                aria-label="Previous photograph"
              >
                <ChevronLeft size={22} />
              </button>

              <img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="aq-lightbox__img"
              />

              <button
                type="button"
                className="aq-lightbox__nav aq-lightbox__nav--next"
                onClick={goNext}
                aria-label="Next photograph"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="aq-lightbox__caption">
              <div className="aq-lightbox__caption-meta">
                <span>
                  <Clock size={13} aria-hidden="true" /> {activePhoto.date}
                </span>
                <span>
                  <MapPin size={13} aria-hidden="true" /> {activePhoto.location}
                </span>
              </div>
              <h3 className="aq-lightbox__title">{activePhoto.title}</h3>
              <p className="aq-lightbox__desc">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
