import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [state, setState] = useState<'rest' | 'link' | 'label'>('rest');
  const [label, setLabel] = useState('');

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setShown(true);

      const el = e.target as HTMLElement | null;
      const cursorTarget = el?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const txt = cursorTarget.getAttribute('data-cursor') || '';
        setLabel(txt);
        setState(txt ? 'label' : 'link');
        return;
      }

      const interactive = el?.closest('a, button');
      if (interactive) {
        setLabel('');
        setState('link');
        return;
      }

      setLabel('');
      setState('rest');
    };

    const onLeave = () => setShown(false);

    const tick = () => {
      curX += (targetX - curX) * 0.28;
      curY += (targetY - curY) * 0.28;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-shown={shown ? 'true' : 'false'}
      data-state={state}
      className="site-cursor"
    >
      <span className="site-cursor-point">
        <span>{label}</span>
      </span>
    </div>
  );
}
