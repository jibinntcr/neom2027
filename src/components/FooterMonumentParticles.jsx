'use client';

import { useEffect, useRef } from 'react';

/**
 * Formal Biosphere & Timber Micro-Particle Field for the lower-footer monument.
 * Combines warm golden wood-dust motes, emerald chlorophyll spores, and faint
 * architectural precision filaments. Pauses automatically when off-screen.
 */
export default function FooterMonumentParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const parent = canvas.parentElement;
    if (!parent) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;
    let particles = [];
    const pointer = { x: -9999, y: -9999, active: false };

    // Formal dual palette: warm architectural timber gold + biosphere emerald mint
    const PALETTE = [
      { r: 245, g: 204, b: 146 }, // warm honey oak
      { r: 229, g: 173, b: 104 }, // golden teak mote
      { r: 117, g: 206, b: 186 }, // biosphere mint
      { r: 72, g: 232, b: 194 }   // luminous forest chlorophyll
    ];

    const createParticles = (w, h) => {
      const count = w < 640 ? 28 : w < 1080 ? 42 : 58;
      const next = [];
      for (let i = 0; i < count; i += 1) {
        const tone = PALETTE[i % PALETTE.length];
        const radius = 0.9 + Math.random() * 1.55;
        next.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: radius,
          vx: 0.08 + Math.random() * 0.22,
          vy: -(0.12 + Math.random() * 0.26),
          baseAlpha: 0.34 + Math.random() * 0.48,
          phase: Math.random() * Math.PI * 2,
          freq: 0.0009 + Math.random() * 0.0014,
          tone
        });
      }
      return next;
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Optional subtle cursor spotlight when hovering the monument
      if (pointer.active) {
        const spot = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          4,
          pointer.x,
          pointer.y,
          150
        );
        spot.addColorStop(0, 'rgba(240, 196, 132, 0.14)');
        spot.addColorStop(0.5, 'rgba(117, 206, 186, 0.07)');
        spot.addColorStop(1, 'rgba(4, 16, 20, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // Update positions
      if (!reducedMotion) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const sway = Math.sin(now * p.freq + p.phase) * 0.18;
          p.x += p.vx + sway;
          p.y += p.vy;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 1 && distSq < 12100) {
              const dist = Math.sqrt(distSq);
              const force = (110 - dist) / 110;
              p.x += (dx / dist) * force * 0.45;
              p.y += (dy / dist) * force * 0.45;
            }
          }

          if (p.y < -12) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x > width + 14) p.x = -10;
          else if (p.x < -14) p.x = width + 10;
        }
      }

      // Formal architectural precision filaments between nearby particles
      const linkDist = width < 640 ? 74 : 98;
      const linkDistSq = linkDist * linkDist;
      ctx.lineWidth = 0.65;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(dSq) / linkDist;
            ctx.strokeStyle = `rgba(182, 214, 186, ${(ratio * 0.13).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Render glowing timber & chlorophyll motes
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const pulse = reducedMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(now * (p.freq * 1.6) + p.phase);
        const alpha = Math.min(0.95, p.baseAlpha * pulse);
        const { r, g, b } = p.tone;

        // Soft outer halo
        const haloR = p.r * 4.4;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.52).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.16).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp luminous core
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      drawFrame(now);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (rafId !== null) return;
      if (reducedMotion) {
        drawFrame(performance.now());
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    resize();

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resize();
            if (reducedMotion && isVisible) drawFrame(performance.now());
          })
        : null;
    if (ro) ro.observe(parent);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isVisible = Boolean(entry && entry.isIntersecting);
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '160px 0px' }
          )
        : null;

    if (io) {
      io.observe(parent);
    } else {
      isVisible = true;
      startLoop();
    }

    const onPointerMove = (e) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    parent.addEventListener('pointermove', onPointerMove, { passive: true });
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      stopLoop();
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="footer-monument__canvas" aria-hidden="true" />;
}
