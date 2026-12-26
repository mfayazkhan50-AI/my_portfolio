import React, { useEffect, useState } from 'react';

export default function CursorFollower() {
  const [pos, setPos] = useState({ x: -120, y: -120 });
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return undefined;

    setEnabled(true);

    let rafId = 0;
    let targetX = -120;
    let targetY = -120;
    let curX = -120;
    let curY = -120;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      const nextLabel = target ? target.getAttribute('data-cursor') || '' : '';
      setLabel(nextLabel);
      setActive(Boolean(target));
    };

    const onLeave = () => {
      setActive(false);
      setLabel('');
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      setPos({ x: curX, y: curY });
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

  if (!enabled) return null;

  return (
    <div
      className={`cursor-ring ${active ? 'is-expanded' : ''}`}
      style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      aria-hidden="true"
    >
      <span className="cursor-dot" />
      {label && <span className="cursor-label mono">{label}</span>}
    </div>
  );
}