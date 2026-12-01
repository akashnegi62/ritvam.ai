import { useEffect, useRef, useState } from 'react';

interface GovernanceSlitCanvasProps {
  theme: 'dark' | 'light';
  scrollProgress?: number;
  className?: string;
}

interface Slit {
  offset: number;
  velocity: number;
  phase: number;
  speed: number;
  amp: number;
}

export function GovernanceSlitCanvas({
  theme,
  scrollProgress = 0,
  className = '',
}: GovernanceSlitCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -999, y: -999, vx: 0, active: false });
  const scrollRef = useRef(scrollProgress);
  const themeRef = useRef(theme);
  scrollRef.current = scrollProgress;
  themeRef.current = theme;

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

    const SLIT_COUNT = 72;
    const slits: Slit[] = Array.from({ length: SLIT_COUNT }, (_, i) => ({
      offset: 0,
      velocity: 0,
      phase: i * 0.31,
      speed: 0.4 + ((i * 17) % 11) * 0.07,
      amp: (i % 6 === 0 ? 5.2 : 1.5) * (i % 2 === 0 ? 1 : -1),
    }));

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = nx - (pointerRef.current.active ? pointerRef.current.x : nx);
      pointerRef.current = {
        x: nx,
        y: ny,
        vx: Math.max(-56, Math.min(56, dx)),
        active: nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height,
      };
    };

    const onLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.vx = 0;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);

    const draw = (now: number) => {
      const t = now * 0.001;
      const isDark = themeRef.current === 'dark';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Canvas field base
      ctx.fillStyle = isDark ? '#121213' : '#ebe9e3';
      ctx.fillRect(0, 0, width, height);

      const slitH = height / SLIT_COUNT;
      const pointer = pointerRef.current;
      const anchorX = width * 0.68;
      const anchorY = height * 0.48;
      const scrollFade = Math.max(0.32, 1 - scrollRef.current * 0.6);

      // Render architectural concentric enforcement field sliced into horizontal slits
      for (let i = 0; i < SLIT_COUNT; i++) {
        const s = slits[i];
        const y = i * slitH;
        const centerY = y + slitH * 0.5;

        if (!reducedMotion) {
          const ambient = Math.sin(t * s.speed + s.phase) * s.amp;
          if (pointer.active) {
            const distY = Math.abs(centerY - pointer.y);
            const radius = Math.max(64, height * 0.17);
            if (distY < radius) {
              const falloff = Math.pow(1 - distY / radius, 1.8);
              const bandSign = i % 3 === 0 ? -1.15 : i % 2 === 0 ? 1 : -0.7;
              const impulse = (pointer.vx * 1.4 + bandSign * 14) * falloff;
              s.velocity += (impulse - s.offset) * 0.18;
            }
          }
          const scrollShear =
            scrollRef.current > 0.04
              ? Math.sin(i * 0.4 + scrollRef.current * 6) * scrollRef.current * 16
              : 0;

          s.velocity += -s.offset * 0.078;
          s.velocity *= 0.82;
          s.offset += s.velocity;

          const shiftX = s.offset + ambient + scrollShear;
          const relY = (centerY - anchorY) / (height * 0.44);

          if (Math.abs(relY) <= 1.05) {
            const ringWidth = Math.sqrt(Math.max(0, 1.05 * 1.05 - relY * relY)) * Math.min(width * 0.34, 420);
            const xCenter = anchorX + shiftX;

            // Outer architectural governance field band
            ctx.fillStyle = isDark
              ? `rgba(239, 238, 232, ${0.065 * scrollFade})`
              : `rgba(20, 20, 21, ${0.07 * scrollFade})`;
            ctx.fillRect(xCenter - ringWidth, y, ringWidth * 2, Math.max(1, slitH - 0.8));

            // Inner dense chokepoint core band
            const coreW = ringWidth * 0.52;
            ctx.fillStyle = isDark
              ? `rgba(239, 238, 232, ${0.12 * scrollFade})`
              : `rgba(20, 20, 21, ${0.11 * scrollFade})`;
            ctx.fillRect(xCenter - coreW, y, coreW * 2, Math.max(1, slitH - 0.8));

            // Razor-thin vertical enforcement axis tick on every 4th slit
            if (i % 4 === 0) {
              ctx.fillStyle = isDark
                ? `rgba(188, 207, 63, ${0.42 * scrollFade})`
                : `rgba(86, 97, 15, ${0.45 * scrollFade})`;
              ctx.fillRect(xCenter - 1, y, 2, Math.max(1, slitH - 1));
            }
          }
        }
      }

      // Directional readability vignette so left-aligned hero typography keeps high contrast
      const scrim = ctx.createLinearGradient(0, 0, width * 0.72, 0);
      if (isDark) {
        scrim.addColorStop(0, 'rgba(18, 18, 19, 0.92)');
        scrim.addColorStop(0.55, 'rgba(18, 18, 19, 0.48)');
        scrim.addColorStop(1, 'rgba(18, 18, 19, 0.08)');
      } else {
        scrim.addColorStop(0, 'rgba(235, 233, 227, 0.94)');
        scrim.addColorStop(0.55, 'rgba(235, 233, 227, 0.5)');
        scrim.addColorStop(1, 'rgba(235, 233, 227, 0.08)');
      }
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);

      pointer.vx *= 0.7;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
