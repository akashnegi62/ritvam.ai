import { useEffect, useRef, useState } from 'react';

interface SlitTearPortraitProps {
  src: string;
  alt: string;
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

export function SlitTearPortrait({
  src,
  alt,
  scrollProgress = 0,
  className = '',
}: SlitTearPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pointerRef = useRef({ x: -999, y: -999, vx: 0, vy: 0, active: false });
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = src;
    img.onload = () => {
      imgRef.current = img;
      setLoaded(true);
    };
    img.onerror = () => {
      setFailed(true);
    };
  }, [src]);

  useEffect(() => {
    if (!loaded || reducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const img = imgRef.current;
    if (!canvas || !container || !img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SLIT_COUNT = 78;
    const slits: Slit[] = Array.from({ length: SLIT_COUNT }, (_, i) => ({
      offset: 0,
      velocity: 0,
      phase: i * 0.37,
      speed: 0.45 + ((i * 19) % 10) * 0.08,
      amp: (i % 7 === 0 ? 5.5 : 1.6) * (i % 2 === 0 ? 1 : -1),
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

    const handleMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = nx - (pointerRef.current.active ? pointerRef.current.x : nx);
      pointerRef.current = {
        x: nx,
        y: ny,
        vx: Math.max(-60, Math.min(60, dx)),
        vy: 0,
        active: nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height,
      };
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.vx = 0;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    container.addEventListener('pointerleave', handleLeave);

    const draw = (now: number) => {
      const t = now * 0.001;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Compute cover crop for portrait
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      let drawX = 0;
      let drawY = 0;

      if (boxAspect > imgAspect) {
        drawW = width;
        drawH = width / imgAspect;
        drawX = 0;
        drawY = (height - drawH) * 0.22;
      } else {
        drawH = height;
        drawW = height * imgAspect;
        drawX = (width - drawW) * 0.56;
        drawY = 0;
      }

      const slitH = height / SLIT_COUNT;
      const pointer = pointerRef.current;
      const scrollFade = Math.max(0.28, 1 - scrollRef.current * 0.65);

      ctx.globalAlpha = scrollFade;

      for (let i = 0; i < SLIT_COUNT; i++) {
        const s = slits[i];
        const y = i * slitH;
        const centerY = y + slitH * 0.5;

        // Ambient horizontal drift
        const ambient = Math.sin(t * s.speed + s.phase) * s.amp;

        // Pointer slit tear force
        if (pointer.active) {
          const distY = Math.abs(centerY - pointer.y);
          const radius = Math.max(60, height * 0.16);
          if (distY < radius) {
            const falloff = Math.pow(1 - distY / radius, 1.8);
            const bandSign = i % 3 === 0 ? -1.15 : i % 2 === 0 ? 1 : -0.75;
            const impulse = (pointer.vx * 1.45 + bandSign * 14) * falloff;
            s.velocity += (impulse - s.offset) * 0.18;
          }
        }

        // Scroll slight shear
        const scrollShear =
          scrollRef.current > 0.05
            ? Math.sin(i * 0.45 + scrollRef.current * 6) * scrollRef.current * 18
            : 0;

        // Spring mend back to zero
        s.velocity += -s.offset * 0.075;
        s.velocity *= 0.82;
        s.offset += s.velocity;

        const totalShiftX = s.offset + ambient + scrollShear;

        // Map slit back to source image coordinates
        const sy = ((y - drawY) / drawH) * img.naturalHeight;
        const sh = (slitH / drawH) * img.naturalHeight;

        if (sy + sh > 0 && sy < img.naturalHeight) {
          const clampedSy = Math.max(0, sy);
          const clampedSh = Math.min(img.naturalHeight - clampedSy, sh + (sy < 0 ? sy : 0));
          if (clampedSh > 0.5) {
            const destY = drawY + (clampedSy / img.naturalHeight) * drawH;
            const destH = (clampedSh / img.naturalHeight) * drawH + 0.6;
            ctx.drawImage(
              img,
              0,
              clampedSy,
              img.naturalWidth,
              clampedSh,
              drawX + totalShiftX,
              destY,
              drawW,
              destH
            );
          }
        }
      }

      // Subtle vignette & dark editorial blend
      ctx.globalAlpha = 1;
      const grad = ctx.createRadialGradient(
        width * 0.58,
        height * 0.44,
        width * 0.08,
        width * 0.54,
        height * 0.48,
        Math.max(width, height) * 0.72
      );
      grad.addColorStop(0, 'rgba(18, 18, 19, 0.05)');
      grad.addColorStop(0.65, 'rgba(18, 18, 19, 0.52)');
      grad.addColorStop(1, 'rgba(18, 18, 19, 0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      pointer.vx *= 0.7;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, [loaded, reducedMotion]);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden bg-[#121213] ${className}`}>
      {/* Fallback / initial static still frame */}
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover object-[56%_22%] transition-opacity duration-700 ${
            loaded && !reducedMotion ? 'opacity-0' : 'opacity-65'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1a1a1c] via-[#121213] to-[#0a0a0b]">
          <span className="text-xs tracking-label text-[#838387] uppercase">Portrait study</span>
        </div>
      )}

      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle directional readability scrim for left-aligned hero type */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121213]/85 via-[#121213]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121213] via-transparent to-[#121213]/65"
      />
    </div>
  );
}
