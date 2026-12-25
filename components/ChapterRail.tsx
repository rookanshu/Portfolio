'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import LiveClock from './LiveClock';

type Chapter = {
  number: string;
  label: string;
  href: string;
};

export default function ChapterRail({ chapters }: { chapters: readonly Chapter[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(Math.min(1, Math.max(0, latest)) * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const ids = chapters.map((c) => c.href.replace('#', ''));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const idx = ids.indexOf(visible.target.id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  const activeNumber = String(activeIndex + 1).padStart(2, '0');
  const totalNumber = String(chapters.length).padStart(2, '0');

  return (
    <aside className="chapter-rail" aria-label="Chapters overview">
      <div className="rail-progress-track" aria-hidden="true">
        <motion.div className="rail-progress-fill" style={{ scaleY }} />
      </div>

      <div className="rail-mark">
        <span className="rail-tag">31.2560°N</span>
        <span className="rail-code">HB / 26</span>
        <LiveClock />
      </div>

      <nav className="chapter-nav" aria-label="Chapter navigation">
        {chapters.map(({ number, label, href }, idx) => {
          const isActive = idx === activeIndex;
          return (
            <a
              href={href}
              key={label}
              className={`chapter-link ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={(e) => {
                setActiveIndex(idx);
                e.currentTarget.blur();
              }}
            >
              {isActive && (
                <motion.i
                  layoutId="rail-active-dot"
                  className="rail-active-dot"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <small>
                {number} · {label}
              </small>
            </a>
          );
        })}
      </nav>

      <div className="rail-status">
        <span>
          {activeNumber} / {totalNumber}
        </span>
        <span>{String(percent).padStart(2, '0')}%</span>
      </div>
    </aside>
  );
}
