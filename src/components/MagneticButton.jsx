import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({ children, className = '', href, onClick, type = 'button' }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const motionProps = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring', stiffness: 360, damping: 24, mass: 0.4 },
    className: `mag-btn ${className}`
  };

  if (href) {
    return (
      <motion.a {...motionProps} href={href}>
        <span className="shimmer-sweep" aria-hidden="true" />
        <span className="mag-inner">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button {...motionProps} type={type} onClick={onClick}>
      <span className="shimmer-sweep" aria-hidden="true" />
      <span className="mag-inner">{children}</span>
    </motion.button>
  );
}