'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';

export default function HeroField() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState({ x: 50, y: 50 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const hero = fieldRef.current?.closest('.hero') as HTMLElement | null;
      if (!hero) return;
      const distance = hero.offsetHeight - window.innerHeight;
      const progress = distance > 0 ? window.scrollY / distance : 0;
      setScrollProgress(Math.min(1, Math.max(0, progress)));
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
    setPoint({
      x: Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)),
    });
  }

  const style = { '--pointer-x': `${point.x}%`, '--pointer-y': `${point.y}%`, '--scroll-progress': scrollProgress } as CSSProperties;

  return <div ref={fieldRef} className="hero-field interactive-field" aria-hidden="true" onPointerMove={handleMove} style={style}><div className="field-scan" /><div className="field-ring ring-a" /><div className="field-ring ring-b" /><div className="field-cross" /><div className="field-orbit orbit-a" /><div className="field-orbit orbit-b" /><span className="field-point p1" /><span className="field-point p2" /><span className="field-point p3" /><span className="field-pointer" /><small>COORDINATE FIELD / {String(Math.round(scrollProgress * 100)).padStart(2, '0')}</small></div>;
}
