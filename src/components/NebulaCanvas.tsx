import { useEffect, useRef, useState } from 'react';

interface NebulaCanvasProps {
  className?: string;
  interactiveHint?: boolean;
  fullMode?: boolean;
}

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  hue: 'violet' | 'indigo' | 'bone';
  alpha: number;
  phase: number;
}

export function NebulaCanvas({
  className = '',
  interactiveHint = true,
  fullMode = false,
}: NebulaCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -999, y: -999, vx: 0, vy: 0, active: false });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId = 0;

    const initParticles = () => {
      const count = fullMode ? 1500 : 950;
      particles = Array.from({ length: count }, (_, i) => {
        // Distribute along organic diagonal cosmic filament band
        const bandT = (i / count) * 1.15 - 0.075;
        const spread = (Math.random() - 0.5) * 0.56 + (Math.random() - 0.5) * 0.25;
        const cx = 0.5 + (bandT - 0.5) * 0.92 + spread * 0.35;
        const cy = 0.52 - (bandT - 0.5) * 0.55 + spread * 0.62;
        const x = Math.max(0.02, Math.min(0.98, cx)) * width;
        const y = Math.max(0.02, Math.min(0.98, cy)) * height;

        const r = Math.random();
        const hue: Particle['hue'] = r < 0.56 ? 'violet' : r < 0.84 ? 'indigo' : 'bone';
        return {
          x,
          y,
          homeX: x,
          homeY: y,
          vx: 0,
          vy: 0,
          size: hue === 'bone' ? 1.1 + Math.random() * 1.4 : 0.9 + Math.random() * 1.8,
          hue,
          alpha: 0.25 + Math.random() * 0.72,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      initParticles();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = nx - (pointerRef.current.active ? pointerRef.current.x : nx);
      const dy = ny - (pointerRef.current.active ? pointerRef.current.y : ny);
      pointerRef.current = {
        x: nx,
        y: ny,
        vx: dx,
        vy: dy,
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const renderFrame = (now: number) => {
      const t = now * 0.001;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deep obsidian-navy cosmic gradient backdrop
      const bg = ctx.createRadialGradient(
        width * 0.52,
        height * 0.48,
        width * 0.05,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      bg.addColorStop(0, '#111624');
      bg.addColorStop(0.55, '#090b12');
      bg.addColorStop(1, '#050609');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Soft ambient nebula core glow
      const glow = ctx.createRadialGradient(
        width * 0.54,
        height * 0.46,
        10,
        width * 0.54,
        height * 0.46,
        width * 0.44
      );
      glow.addColorStop(0, 'rgba(124, 92, 255, 0.14)');
      glow.addColorStop(0.5, 'rgba(67, 56, 202, 0.06)');
      glow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const pointer = pointerRef.current;
      const influenceR = fullMode ? 170 : 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          const driftX = Math.cos(t * 0.42 + p.phase) * 9;
          const driftY = Math.sin(t * 0.36 + p.phase * 1.3) * 7;
          const targetX = p.homeX + driftX;
          const targetY = p.homeY + driftY;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceR && dist > 0.01) {
              const force = Math.pow(1 - dist / influenceR, 2);
              p.vx += (dx / dist) * force * 3.6 + pointer.vx * force * 0.18;
              p.vy += (dy / dist) * force * 3.6 + pointer.vy * force * 0.18;
            }
          }

          p.vx += (targetX - p.x) * 0.022;
          p.vy += (targetY - p.y) * 0.022;
          p.vx *= 0.89;
          p.vy *= 0.89;
          p.x += p.vx;
          p.y += p.vy;
        }

        if (p.hue === 'violet') {
          ctx.fillStyle = `rgba(176, 152, 255, ${p.alpha})`;
        } else if (p.hue === 'indigo') {
          ctx.fillStyle = `rgba(112, 134, 245, ${p.alpha * 0.85})`;
        } else {
          ctx.fillStyle = `rgba(239, 238, 232, ${p.alpha * 0.92})`;
        }

        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [fullMode, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#07080a] ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Interactive Nebula particle simulation" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.08]"
      />
      {interactiveHint && (
        <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-center justify-between text-[11px] font-medium tracking-label text-[#cfcdc5]/80 uppercase">
          <span>Nebula — live, one of 20 worlds</span>
          <span className="hidden sm:inline">Move · Click to enter</span>
        </div>
      )}
    </div>
  );
}
