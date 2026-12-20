'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Layers, Minimize2, Sparkles, ArrowRight } from 'lucide-react';

const PANEL_PRESETS = [
  {
    id: 'commercial',
    code: '01',
    name: 'Commercial Plywood',
    slug: '/products/commercial-plywood',
    eyebrow: 'Balanced Multi-Ply · Furniture & Cabinetry',
    badge: 'Calibrated Interior Core',
    thumb: '/assets/neom-brand/face-edge-commercial.jpg',
    topTexture: '/assets/wood-textures/commercial-0.jpg',
    coreTexture0: '/assets/wood-textures/commercial-0.jpg',
    coreTexture90: '/assets/wood-textures/commercial-90.jpg',
    coreTint: '#C79B68',
    deepCoreTint: '#9C7044',
    edgeColor: '#A87D4F',
    resinColor: 'rgba(222, 185, 126, 0.34)',
    glowColor: 'rgba(184, 146, 90, 0.24)',
    slabThickness: 11,
    specNote: 'Sanded face veneer with balanced 6-ply cross-laminated core for clean cabinetry & joinery.',
    layers: [
      {
        id: 'c-face',
        num: 'L1',
        title: 'Rotary-Sanded Commercial Face',
        detail: 'Smooth furniture-ready veneer prepared for laminate pressing, veneer overlay or paint.',
        type: 'face',
        explodedZ: 118,
        pressedZ: 24
      },
      {
        id: 'c-resin',
        num: 'L2',
        title: 'Interior MR Adhesive Film',
        detail: 'Uniform moisture-balanced resin matrix cured under controlled hot-press cycles.',
        type: 'resin',
        explodedZ: 74,
        pressedZ: 15
      },
      {
        id: 'c-core-a',
        num: 'L3',
        title: 'Longitudinal Furniture Core (0°)',
        detail: 'Lightweight balanced timber core engineered for flat cabinet carcasses and shelving.',
        type: 'core-light',
        explodedZ: 30,
        pressedZ: 6
      },
      {
        id: 'c-core-b',
        num: 'L4',
        title: 'Cross-Laminated Core (90°)',
        detail: 'Perpendicular veneer layup neutralizes seasonal warp and improves screw retention.',
        type: 'core-dark',
        explodedZ: -14,
        pressedZ: -4
      },
      {
        id: 'c-core-c',
        num: 'L5',
        title: 'Counter-Balance Core (0°)',
        detail: 'Symmetrical density profile for clean circular-saw cuts and edge banding.',
        type: 'core-light',
        explodedZ: -58,
        pressedZ: -13
      },
      {
        id: 'c-back',
        num: 'L6',
        title: 'Stabilizing Back Veneer',
        detail: 'Matched balancing veneer locks dimensional flatness across the full 8×4 ft sheet.',
        type: 'back',
        explodedZ: -100,
        pressedZ: -22
      }
    ]
  },
  {
    id: 'hardwood',
    code: '02',
    name: 'Hardwood Panels',
    slug: '/products/hardwood-panels',
    eyebrow: 'High-Density Hardwood · Structural Joinery',
    badge: '7-Ply Dense Hardwood Core',
    thumb: '/assets/neom-brand/face-edge-hardwood.jpg',
    topTexture: '/assets/wood-textures/hardwood-0.jpg',
    coreTexture0: '/assets/wood-textures/hardwood-0.jpg',
    coreTexture90: '/assets/wood-textures/hardwood-90.jpg',
    coreTint: '#8F5733',
    deepCoreTint: '#5B331A',
    edgeColor: '#6E3E22',
    resinColor: 'rgba(218, 138, 72, 0.42)',
    glowColor: 'rgba(176, 114, 62, 0.3)',
    slabThickness: 13,
    specNote: '7-ply high-density hardwood stack engineered for heavy load stability and superior screw holding.',
    layers: [
      {
        id: 'h-face',
        num: 'L1',
        title: 'Selected Dense Hardwood Face',
        detail: 'Tight-grained hardwood face veneer built for high-wear furniture and architectural joinery.',
        type: 'face',
        explodedZ: 126,
        pressedZ: 28
      },
      {
        id: 'h-resin',
        num: 'L2',
        title: 'High-Density Phenolic Bond Grid',
        detail: 'Reinforced structural bonding matrix engineered for demanding humidity and load cycles.',
        type: 'resin',
        explodedZ: 88,
        pressedZ: 19
      },
      {
        id: 'h-core-1',
        num: 'L3',
        title: 'High-Density Hardwood Ply (0°)',
        detail: 'Heavy hardwood core strips delivering superior static bending strength and rigidity.',
        type: 'core-dark',
        explodedZ: 48,
        pressedZ: 10
      },
      {
        id: 'h-core-2',
        num: 'L4',
        title: '90° Structural Cross-Core',
        detail: 'Cross-bonded dense hardwood layer locking fasteners firmly in heavy-duty hinges.',
        type: 'core-light',
        explodedZ: 6,
        pressedZ: 0
      },
      {
        id: 'h-core-3',
        num: 'L5',
        title: 'Load-Bearing Center Core (0°)',
        detail: 'High-compression hardwood center resisting deflection across wide wardrobe spans.',
        type: 'core-dark',
        explodedZ: -36,
        pressedZ: -10
      },
      {
        id: 'h-core-4',
        num: 'L6',
        title: '90° Counter-Tension Hardwood',
        detail: 'Opposing grain tension prevents cupping or twisting under heavy cabinetry loads.',
        type: 'core-light',
        explodedZ: -76,
        pressedZ: -19
      },
      {
        id: 'h-back',
        num: 'L7',
        title: 'Hardwood Structural Backing',
        detail: 'Full-density hardwood back veneer completing a rigid 7-layer structural block.',
        type: 'back',
        explodedZ: -116,
        pressedZ: -28
      }
    ]
  },
  {
    id: 'starwood',
    code: '03',
    name: 'STARWOOD Supreme',
    slug: '/products#starwood',
    eyebrow: 'Flagship Tier · Architectural Interiors',
    badge: 'Dual-Barrier Calibrated Core',
    thumb: '/assets/starwoods-brand-showcase.jpg',
    topTexture: '/assets/wood-textures/starwood-0.jpg',
    coreTexture0: '/assets/wood-textures/starwood-0.jpg',
    coreTexture90: '/assets/wood-textures/starwood-90.jpg',
    coreTint: '#B98E56',
    deepCoreTint: '#73532B',
    edgeColor: '#8E6A3D',
    resinColor: 'rgba(236, 206, 146, 0.48)',
    glowColor: 'rgba(214, 174, 112, 0.34)',
    slabThickness: 12,
    specNote: 'Precision-calibrated flagship plywood with dual golden thermal & moisture barriers for CNC millwork.',
    layers: [
      {
        id: 's-face',
        num: 'L1',
        title: 'Calibrated Architectural Veneer',
        detail: 'Precision-sanded flagship top face tuned for flawless matte laminates and luxury veneers.',
        type: 'face',
        explodedZ: 126,
        pressedZ: 27
      },
      {
        id: 's-barrier-top',
        num: 'L2',
        title: 'Upper Calibration & Moisture Shield',
        detail: 'Golden thermal bonding barrier sealing the face against kitchen & interior humidity.',
        type: 'resin-gold',
        explodedZ: 88,
        pressedZ: 18
      },
      {
        id: 's-core-1',
        num: 'L3',
        title: 'Zero-Gap CNC Core (0°)',
        detail: 'Tightly composed gap-free veneer core for razor-clean CNC grooves and edge banding.',
        type: 'core-light',
        explodedZ: 46,
        pressedZ: 9
      },
      {
        id: 's-core-2',
        num: 'L4',
        title: 'Cross-Tensioned Equilibrium Core (90°)',
        detail: 'Precision-calibrated perpendicular center ply engineered for uniform sheet flatness.',
        type: 'core-dark',
        explodedZ: 4,
        pressedZ: 0
      },
      {
        id: 's-core-3',
        num: 'L5',
        title: 'Calibrated Mirror Core (0°)',
        detail: 'Matched lower core density guaranteeing zero telegraphing through high-gloss finishes.',
        type: 'core-light',
        explodedZ: -38,
        pressedZ: -9
      },
      {
        id: 's-barrier-bot',
        num: 'L6',
        title: 'Lower Thermal Balance Shield',
        detail: 'Symmetrical golden resin barrier equalizing moisture resistance across both faces.',
        type: 'resin-gold',
        explodedZ: -78,
        pressedZ: -18
      },
      {
        id: 's-back',
        num: 'L7',
        title: 'STARWOOD Precision Back Veneer',
        detail: 'Calibrated architectural back veneer completing the flagship SUPREME construction.',
        type: 'back',
        explodedZ: -116,
        pressedZ: -27
      }
    ]
  },
  {
    id: 'packing',
    code: '04',
    name: 'Packing Grade',
    slug: '/products/neom-packing-grade-plywood',
    eyebrow: 'Industrial Transit · Crates & Export Skids',
    badge: '5-Ply Heavy-Impact Crate Core',
    thumb: '/assets/neom-brand/face-edge-packing.jpg',
    topTexture: '/assets/wood-textures/packing-0.jpg',
    coreTexture0: '/assets/wood-textures/packing-0.jpg',
    coreTexture90: '/assets/wood-textures/packing-90.jpg',
    coreTint: '#C5A67C',
    deepCoreTint: '#8C6F4C',
    edgeColor: '#9E815C',
    resinColor: 'rgba(176, 198, 162, 0.34)',
    glowColor: 'rgba(146, 168, 134, 0.26)',
    slabThickness: 15,
    specNote: 'Extra-thick 5-ply heavy-impact construction engineered for industrial crates, nailing and export transit.',
    layers: [
      {
        id: 'p-face',
        num: 'L1',
        title: 'Utility Crate & Stencil Face',
        detail: 'Tough utility-grade top veneer designed for crate walls, stencilling and scuff resistance.',
        type: 'face',
        explodedZ: 112,
        pressedZ: 24
      },
      {
        id: 'p-resin',
        num: 'L2',
        title: 'Impact-Shock Bonding Line',
        detail: 'Industrial adhesive layer absorbing vibration and forklift shock during transit.',
        type: 'resin',
        explodedZ: 60,
        pressedZ: 13
      },
      {
        id: 'p-core-1',
        num: 'L3',
        title: 'Heavy Nail-Retention Core (0°)',
        detail: 'Extra-thick impact core engineered to hold pneumatic nails, staples and corner cleats.',
        type: 'core-light',
        explodedZ: 6,
        pressedZ: 0
      },
      {
        id: 'p-core-2',
        num: 'L4',
        title: 'Cross-Braced Skid Ply (90°)',
        detail: 'Rugged perpendicular core preventing crate walls from splitting under stacked loads.',
        type: 'core-dark',
        explodedZ: -50,
        pressedZ: -13
      },
      {
        id: 'p-back',
        num: 'L5',
        title: 'Reinforced Transit Backing',
        detail: 'Durable bottom veneer completing a rugged 5-layer industrial packaging sheet.',
        type: 'back',
        explodedZ: -104,
        pressedZ: -25
      }
    ]
  }
];

export default function Hero3DShowcase() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [exploded, setExploded] = useState(true);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 58, rz: -38 });
  const stageRef = useRef(null);

  const preset = PANEL_PRESETS[presetIdx];
  const layers = preset.layers;
  const safeLayerIdx = activeLayerIdx < layers.length ? activeLayerIdx : 0;
  const activeLayer = layers[safeLayerIdx];

  const handleSelectPreset = (idx) => {
    setPresetIdx(idx);
    setActiveLayerIdx(0);
  };

  const handlePointerMove = useCallback((e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: 58 - ny * 14,
      rz: -38 + nx * 18
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    setTilt({ rx: 58, rz: -38 });
  }, []);

  return (
    <section
      className="hero3d"
      aria-labelledby="home-hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      ref={stageRef}
    >
      {/* Biosphere Scientific Background Atmosphere */}
      <div className="hero3d__bg" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 767.98px)"
            srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACw="
          />
          <img
            src="/assets/neom-real/neom-facility-overview.jpg"
            alt=""
            width={1408}
            height={768}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="hero3d__bg-img"
          />
        </picture>
        <div className="hero3d__bg-overlay" />
        <div
          className="hero3d__aura"
          style={{
            background:
              'radial-gradient(circle at 68% 44%, rgba(117, 206, 186, 0.24) 0%, rgba(12, 70, 59, 0.28) 36%, rgba(4, 16, 20, 0) 72%)'
          }}
        />
        <div className="hero3d__grid-lines" />

        {/* Scientific Cyan-Mint Reticle Telemetry Markers (Desktop Atmosphere) */}
        <div className="aq-hero-reticle aq-hero-reticle--tl">
          <span className="aq-reticle-mark">+</span>
          <span className="aq-reticle-text">CORE · 0°/90° CROSS-LAMINATED</span>
        </div>
        <div className="aq-hero-reticle aq-hero-reticle--tr">
          <span className="aq-reticle-mark">+</span>
          <span className="aq-reticle-text">STEWARDSHIP · SDG 12 · 9 · 15</span>
        </div>
      </div>

      <div className="container hero3d__container">
        <div className="hero3d__layout">
          {/* LEFT: Aquae Impact Biosphere Typography & Grade Switcher */}
          <div className="hero3d__copy">
            <span className="hero3d__eyebrow">
              <span className="aq-live-dot" aria-hidden="true" />
              <span>NEOM PANELS · {preset.eyebrow}</span>
            </span>

            <h1 id="home-hero-heading" className="hero3d__title aq-hero-disp">
              <span className="aq-hero-disp__white">Engineered for Strength.</span>
              <span className="aq-hero-disp__mint">Designed for Lasting Spaces.</span>
            </h1>

            <p className="hero3d__lead">
              Discover engineered plywood and panel solutions for contemporary interiors, modular
              furniture, architectural millwork and construction.
            </p>

            <div className="btn-group" style={{ marginBottom: '1.85rem' }}>
              <Link href="/products" className="btn btn-mint">
                <span>Explore Products</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/contact?category=Project+Supply" className="btn btn-outline-light">
                Enquire Now
              </Link>
            </div>

            {/* Interactive 3D Material Grade Selector */}
            <div className="hero3d__presets" role="tablist" aria-label="Select 3D wood panel grade">
              {PANEL_PRESETS.map((item, idx) => {
                const isSelected = idx === presetIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectPreset(idx)}
                    className={`hero3d__preset-btn${isSelected ? ' is-active' : ''}`}
                  >
                    <span className="hero3d__preset-code">{item.code}</span>
                    <span className="hero3d__preset-name">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive 3D Floating Multi-Ply Wood Panel Stage (Desktop) + Clean Visual Card (Mobile) */}
          <div className="hero3d__stage-wrap">
            {/* Mobile-Only Clean Layman Panel Showcase (hidden on desktop > 768px) */}
            <div className="hero3d__mobile-showcase" aria-live="polite">
              <div className="hero3d__mobile-media" key={preset.id}>
                <img
                  src={preset.thumb}
                  alt={`${preset.name} — ${preset.badge}`}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
                <div className="hero3d__mobile-scrim" aria-hidden="true" />
                <span className="hero3d__mobile-badge">
                  <span className="hero3d__pulse-dot" />
                  <span>{layers.length}-Ply · {preset.badge}</span>
                </span>
              </div>
              <div className="hero3d__mobile-body">
                <div className="hero3d__mobile-head">
                  <span className="hero3d__mobile-title">{preset.name}</span>
                  <Link href={preset.slug} className="hero3d__mobile-link">
                    <span>Specs</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
                <p className="hero3d__mobile-desc">{preset.specNote}</p>
              </div>
            </div>

            {/* Floating Glass Card 1: Live Layer Inspector */}
            <div className="hero3d__glass-card hero3d__glass-card--top" aria-live="polite">
              <div className="hero3d__glass-kicker">
                <span className="hero3d__pulse-dot" />
                <span>{activeLayer.num} · {preset.name} ({layers.length}-Ply)</span>
              </div>
              <div className="hero3d__glass-title">{activeLayer.title}</div>
              <div className="hero3d__glass-sub">{activeLayer.detail}</div>
            </div>

            {/* 3D Isometric Perspective Scene */}
            <div className="hero3d__scene">
              <div
                className={`hero3d__assembly hero3d__assembly--${preset.id}${exploded ? ' is-exploded' : ' is-pressed'}`}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)`,
                  '--slab-thick': `${preset.slabThickness}px`
                }}
              >
                {/* Ground Ambient Shadow */}
                <div className="hero3d__floor-shadow" aria-hidden="true" />

                {layers.map((layer, idx) => {
                  const z = exploded ? layer.explodedZ : layer.pressedZ;
                  const isLayerActive = idx === safeLayerIdx;
                  const isFace = layer.type === 'face';
                  const isResin = layer.type === 'resin' || layer.type === 'resin-gold';
                  const isGoldResin = layer.type === 'resin-gold';
                  const isDarkCore = layer.type === 'core-dark' || layer.type === 'back';

                  const topBg = isFace
                    ? `linear-gradient(135deg, rgba(255,250,240,0.12) 0%, rgba(10,22,18,0.08) 100%), url("${preset.topTexture}") center/cover`
                    : isGoldResin
                      ? `linear-gradient(135deg, rgba(242, 210, 138, 0.52), rgba(184, 146, 90, 0.22))`
                      : isResin
                        ? `linear-gradient(135deg, ${preset.resinColor}, rgba(232, 205, 164, 0.14))`
                        : isDarkCore
                          ? `linear-gradient(135deg, rgba(20,12,4,0.12) 0%, rgba(16,9,3,0.26) 100%), url("${preset.coreTexture90}") center/cover`
                          : `linear-gradient(135deg, rgba(255,244,224,0.06) 0%, rgba(28,16,6,0.16) 100%), url("${preset.coreTexture0}") center/cover`;

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onMouseEnter={() => setActiveLayerIdx(idx)}
                      onFocus={() => setActiveLayerIdx(idx)}
                      onClick={() => setActiveLayerIdx(idx)}
                      aria-label={`Inspect ${layer.title}`}
                      className={`hero3d__slab hero3d__slab--${layer.type}${isLayerActive ? ' is-highlighted' : ''}`}
                      style={{
                        transform: `translateZ(${z}px)`,
                        '--slab-edge': isGoldResin
                          ? 'rgba(236, 206, 146, 0.78)'
                          : isResin
                            ? 'rgba(232, 205, 164, 0.55)'
                            : preset.edgeColor,
                        '--slab-edge-dark': isGoldResin
                          ? 'rgba(184, 146, 90, 0.6)'
                          : isResin
                            ? 'rgba(184, 146, 90, 0.45)'
                            : preset.deepCoreTint
                      }}
                    >
                      <span className="hero3d__slab-top" style={{ background: topBg }}>
                        {isFace && (
                          <span
                            className="hero3d__wood-engrave hero3d__wood-engrave--face"
                            aria-label={`NEOM Panels ${preset.name}`}
                          >
                            <img
                              src="/assets/neom-icon-n.png"
                              alt=""
                              aria-hidden="true"
                              className="hero3d__engrave-icon"
                            />
                            <img
                              src="/assets/neom-wordmark-light.png"
                              alt="NEOM Panels"
                              className="hero3d__engrave-wordmark"
                            />
                            <span className="hero3d__engrave-glint" aria-hidden="true" />
                          </span>
                        )}
                        {!isFace && !isResin && (
                          <span className="hero3d__wood-engrave hero3d__wood-engrave--core" aria-hidden="true">
                            <img
                              src="/assets/neom-icon-n.png"
                              alt=""
                              className="hero3d__engrave-icon"
                            />
                            <img
                              src="/assets/neom-wordmark-light.png"
                              alt=""
                              className="hero3d__engrave-wordmark"
                            />
                          </span>
                        )}
                        {isResin && (
                          <span
                            className={`hero3d__resin-mesh${isGoldResin ? ' hero3d__resin-mesh--gold' : ''}`}
                          />
                        )}
                      </span>
                      <span className="hero3d__slab-front" />
                      <span className="hero3d__slab-right" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floating Glass Card 2: Active Grade Switcher + Explode/Press Toggle */}
            <div className="hero3d__stage-footer">
              <button
                type="button"
                className="hero3d__grade-chip"
                onClick={() => handleSelectPreset((presetIdx + 1) % PANEL_PRESETS.length)}
                aria-label={`Switch 3D panel grade (currently ${preset.name})`}
                style={{ cursor: 'pointer', textAlign: 'left' }}
              >
                <img
                  src={preset.thumb}
                  alt={preset.name}
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="hero3d__grade-thumb"
                />
                <span className="hero3d__grade-meta">
                  <span className="hero3d__grade-kicker">{preset.badge}</span>
                  <span className="hero3d__grade-name">
                    {preset.name}
                  </span>
                </span>
              </button>

              <button
                type="button"
                className="hero3d__mode-toggle"
                onClick={() => setExploded((v) => !v)}
                aria-pressed={!exploded}
              >
                {exploded ? <Minimize2 size={15} /> : <Layers size={15} />}
                <span>{exploded ? 'Hot-Press Board' : 'Explode Plies'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scientific Millimeter Ruler & Biosphere Telemetry Footer Bar */}
        <div className="aq-hero-ruler" aria-hidden="true">
          <div className="aq-hero-ruler__ticks" />
          <div className="aq-hero-ruler__meta">
            <span>FIG. 00 — MULTI-PLY ANATOMY · {preset.name.toUpperCase()}</span>
            <span>CALIBRATED CONSTRUCTION · UNIFORM FLATNESS</span>
            <span>ENGINEERED FOR EXCELLENCE · RESPONSIBLE MANUFACTURING</span>
          </div>
        </div>
      </div>
    </section>
  );
}
