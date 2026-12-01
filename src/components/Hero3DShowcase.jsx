'use client';

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Layers, Minimize2, Sparkles } from 'lucide-react';

const PANEL_PRESETS = [
  {
    id: 'commercial',
    code: '01',
    name: 'Commercial Plywood',
    slug: '/products/commercial-plywood',
    eyebrow: 'Balanced Multi-Ply · Furniture & Cabinetry',
    badge: 'Calibrated Interior Core',
    thumb: '/assets/neom-brand/face-edge-commercial.jpg',
    topTexture: '/assets/neom-brand/detail-face-commercial.jpg',
    coreTint: '#C79B68',
    deepCoreTint: '#9C7044',
    edgeColor: '#A87D4F',
    resinColor: 'rgba(222, 185, 126, 0.34)',
    glowColor: 'rgba(184, 146, 90, 0.24)',
    specNote: 'Sanded face veneer with cross-laminated plies for clean CNC routing & screw holding.'
  },
  {
    id: 'hardwood',
    code: '02',
    name: 'Hardwood Panels',
    slug: '/products/hardwood-panels',
    eyebrow: 'High-Density Hardwood · Structural Joinery',
    badge: 'Dense Hardwood Architecture',
    thumb: '/assets/neom-brand/face-edge-hardwood.jpg',
    topTexture: '/assets/neom-brand/face-edge-hardwood.jpg',
    coreTint: '#9A633C',
    deepCoreTint: '#6B4024',
    edgeColor: '#7A4A2B',
    resinColor: 'rgba(212, 155, 92, 0.36)',
    glowColor: 'rgba(176, 114, 62, 0.28)',
    specNote: 'Selected hardwood veneers engineered for superior load stability and refined machining.'
  },
  {
    id: 'starwood',
    code: '03',
    name: 'STARWOOD Supreme',
    slug: '/products#starwood',
    eyebrow: 'Flagship Tier · Architectural Interiors',
    badge: 'SELECT · SIGNATURE · SUPREME',
    thumb: '/assets/starwoods-brand-showcase.jpg',
    topTexture: '/assets/neom-real/neom-commercial-plywood-stack.jpg',
    coreTint: '#B68A55',
    deepCoreTint: '#6F512E',
    edgeColor: '#8B683E',
    resinColor: 'rgba(232, 205, 164, 0.42)',
    glowColor: 'rgba(214, 174, 112, 0.32)',
    specNote: 'Flagship architectural plywood tier engineered for demanding custom millwork and fit-outs.'
  },
  {
    id: 'packing',
    code: '04',
    name: 'Packing Grade',
    slug: '/products/neom-packing-grade-plywood',
    eyebrow: 'Industrial Transit · Crates & Export Skids',
    badge: 'NEOM Packing Grade Plywood',
    thumb: '/assets/neom-brand/face-edge-packing.jpg',
    topTexture: '/assets/neom-brand/face-edge-packing.jpg',
    coreTint: '#C2A37B',
    deepCoreTint: '#8F7350',
    edgeColor: '#9E815C',
    resinColor: 'rgba(196, 174, 136, 0.3)',
    glowColor: 'rgba(146, 168, 134, 0.24)',
    specNote: 'Reliable impact strength and nail-holding performance for heavy industrial packaging.'
  }
];

const PLY_LAYERS = [
  {
    id: 'face',
    num: 'L1',
    title: 'Calibrated Face Veneer',
    detail: 'Precision-sanded architectural top face ready for laminates, veneers or polish.',
    type: 'face',
    explodedZ: 120,
    pressedZ: 24
  },
  {
    id: 'resin',
    num: 'L2',
    title: 'Thermal Bonding Film',
    detail: 'Controlled adhesive matrix cured under multi-daylight hydraulic hot-pressing.',
    type: 'resin',
    explodedZ: 78,
    pressedZ: 15
  },
  {
    id: 'core-a',
    num: 'L3',
    title: 'Longitudinal Core Ply (0°)',
    detail: 'Selected timber core aligned along primary panel length for rigid span support.',
    type: 'core-light',
    explodedZ: 34,
    pressedZ: 6
  },
  {
    id: 'core-b',
    num: 'L4',
    title: 'Cross-Laminated Core (90°)',
    detail: 'Perpendicular grain orientation neutralizes seasonal warp and internal stress.',
    type: 'core-dark',
    explodedZ: -12,
    pressedZ: -4
  },
  {
    id: 'core-c',
    num: 'L5',
    title: 'Counter-Balance Core (0°)',
    detail: 'Symmetrical density profile engineered for clean edge cuts and fastener retention.',
    type: 'core-light',
    explodedZ: -56,
    pressedZ: -13
  },
  {
    id: 'back',
    num: 'L6',
    title: 'Stabilizing Back Veneer',
    detail: 'Balanced bottom veneer completes dimensional equilibrium across the sheet.',
    type: 'back',
    explodedZ: -98,
    pressedZ: -22
  }
];

export default function Hero3DShowcase() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [exploded, setExploded] = useState(true);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 58, rz: -38 });
  const stageRef = useRef(null);

  const preset = PANEL_PRESETS[presetIdx];
  const activeLayer = PLY_LAYERS[activeLayerIdx];

  const handlePointerMove = useCallback((e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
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
      {/* Subtle Architectural Background Atmosphere */}
      <div className="hero3d__bg" aria-hidden="true">
        <img
          src="/assets/neom-real/neom-facility-overview.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="hero3d__bg-img"
        />
        <div className="hero3d__bg-overlay" />
        <div
          className="hero3d__aura"
          style={{ background: `radial-gradient(circle, ${preset.glowColor} 0%, rgba(10, 22, 18, 0) 68%)` }}
        />
        <div className="hero3d__grid-lines" />
      </div>

      <div className="container hero3d__container">
        <div className="hero3d__layout">
          {/* LEFT: Editorial Typography & Grade Switcher */}
          <div className="hero3d__copy">
            <span className="hero3d__eyebrow">
              <Sparkles size={13} aria-hidden="true" />
              {preset.eyebrow}
            </span>

            <h1 id="home-hero-heading" className="hero3d__title">
              Engineering the <em>next generation</em> of wood panels.
            </h1>

            <p className="hero3d__lead">
              NEOM Panels unites material research, cross-laminated panel engineering and
              disciplined manufacturing across furniture, interior architecture and industrial
              packaging.
            </p>

            <div className="btn-group" style={{ marginBottom: '2rem' }}>
              <Link href="/products" className="btn btn-light">
                Explore Panel Solutions

              </Link>
              <Link href="/contact?category=Project+Supply" className="btn btn-outline-light">
                Discuss a Project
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
                    onClick={() => setPresetIdx(idx)}
                    className={`hero3d__preset-btn${isSelected ? ' is-active' : ''}`}
                  >
                    <span className="hero3d__preset-code">{item.code}</span>
                    <span className="hero3d__preset-name">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive 3D Floating Multi-Ply Wood Panel Stage */}
          <div className="hero3d__stage-wrap">
            {/* Floating Glass Card 1: Live Layer Inspector */}
            <div className="hero3d__glass-card hero3d__glass-card--top" aria-live="polite">
              <div className="hero3d__glass-kicker">
                <span className="hero3d__pulse-dot" />
                <span>{activeLayer.num} · Live Ply Anatomy</span>
              </div>
              <div className="hero3d__glass-title">{activeLayer.title}</div>
              <div className="hero3d__glass-sub">{activeLayer.detail}</div>
            </div>

            {/* 3D Isometric Perspective Scene */}
            <div className="hero3d__scene">
              <div
                className={`hero3d__assembly${exploded ? ' is-exploded' : ' is-pressed'}`}
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)`
                }}
              >
                {/* Ground Ambient Shadow */}
                <div className="hero3d__floor-shadow" aria-hidden="true" />

                {PLY_LAYERS.map((layer, idx) => {
                  const z = exploded ? layer.explodedZ : layer.pressedZ;
                  const isLayerActive = idx === activeLayerIdx;
                  const isFace = layer.type === 'face';
                  const isResin = layer.type === 'resin';
                  const isDarkCore = layer.type === 'core-dark' || layer.type === 'back';

                  const topBg = isFace
                    ? `linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(10,22,18,0.12) 100%), url("${preset.topTexture}") center/cover`
                    : isResin
                      ? `linear-gradient(135deg, ${preset.resinColor}, rgba(232, 205, 164, 0.14))`
                      : isDarkCore
                        ? `repeating-linear-gradient(90deg, ${preset.deepCoreTint} 0px, ${preset.deepCoreTint} 14px, ${preset.coreTint} 15px, ${preset.deepCoreTint} 26px)`
                        : `repeating-linear-gradient(0deg, ${preset.coreTint} 0px, ${preset.coreTint} 16px, ${preset.deepCoreTint} 17px, ${preset.coreTint} 30px)`;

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
                        '--slab-edge': isResin ? 'rgba(232, 205, 164, 0.55)' : preset.edgeColor,
                        '--slab-edge-dark': isResin ? 'rgba(184, 146, 90, 0.45)' : preset.deepCoreTint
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
                        {isResin && <span className="hero3d__resin-mesh" />}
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
                onClick={() => setPresetIdx((i) => (i + 1) % PANEL_PRESETS.length)}
                aria-label={`Switch 3D panel grade (currently ${preset.name})`}
                style={{ cursor: 'pointer', textAlign: 'left' }}
              >
                <img
                  src={preset.thumb}
                  alt={preset.name}
                  width={52}
                  height={52}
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
      </div>
    </section>
  );
}
