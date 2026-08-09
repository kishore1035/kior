import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    document.body.style.cursor = 'none';

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const t = e.target.closest('a, button, [role="button"]');
      setHovered(!!t);
    };

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.body.style.cursor = '';
    };
  }, []);

  if (isTouch) return null;

  const size = hovered ? 40 : 10;

  return (
    <motion.div
      animate={{ x: pos.x - size / 2, y: pos.y - size / 2, width: size, height: size }}
      transition={{ type: 'spring', damping: 28, stiffness: 400, mass: 0.2 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        background: hovered ? 'rgba(77,101,240,0.15)' : '#4D65F0',
        border: hovered ? '1.5px solid var(--col-accent)' : 'none',
      }}
    />
  );
}
