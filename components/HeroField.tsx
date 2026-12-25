'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function HeroField() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState({ x: 50, y: 50 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const springX = useSpring(0, { stiffness: 120, damping: 20 });
  const springY = useSpring(0, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const updateProgress = () => {
      const hero = fieldRef.current?.closest('.chapter-intro') as HTMLElement | null;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const total = Math.max(1, rect.height * 0.85);
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      setScrollProgress(progress);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = fieldRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100));
    setPoint({ x, y });
    springX.set((x - 50) * 0.22);
    springY.set((y - 50) * 0.22);
  }

  function handleLeave() {
    springX.set(0);
    springY.set(0);
    setPoint({ x: 50, y: 50 });
  }

  const style = {
    '--pointer-x': `${point.x}%`,
    '--pointer-y': `${point.y}%`,
    '--scroll-progress': scrollProgress,
  } as CSSProperties;

  return (
    <div
      ref={fieldRef}
      className="hero-field interactive-field"
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
    >
      <div className="field-frame-corner tl" />
      <div className="field-frame-corner tr" />
      <div className="field-frame-corner bl" />
      <div className="field-frame-corner br" />

      <div className="field-scan" />
      <motion.div className="field-ring ring-a" style={{ x: springX, y: springY }} />
      <motion.div
        className="field-ring ring-b"
        style={{
          x: springX,
          y: springY,
        }}
      />
      <div className="field-cross" />
      <div className="field-orbit orbit-a" />
      <div className="field-orbit orbit-b" />
      <span className="field-point p1" />
      <span className="field-point p2" />
      <span className="field-point p3" />
      <span className="field-pointer" />

      <div className="field-telemetry-top">
        <span>31.2560°N · 75.7051°E</span>
        <span>
          X:{String(Math.round(point.x)).padStart(3, '0')} Y:{String(Math.round(point.y)).padStart(3, '0')}
        </span>
      </div>

      <div className="field-telemetry-bottom">
        <span>COORDINATE FIELD</span>
        <span>SCR {String(Math.round(scrollProgress * 100)).padStart(2, '0')}%</span>
      </div>
    </div>
  );
}
