'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EXIT_AT = 2850;
const SEEN_KEY = 'hb-intro-seen-v2';

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      // Ignore storage errors
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const duration = alreadySeen ? 0 : media.matches ? 550 : EXIT_AT;
    const start = performance.now();

    const tick =
      duration > 0
        ? window.setInterval(() => {
            const pct = Math.min(100, Math.round(((performance.now() - start) / duration) * 100));
            setProgress(pct);
          }, 40)
        : undefined;

    const timer = window.setTimeout(dismiss, duration);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      if (tick) window.clearInterval(tick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-loader"
          role="presentation"
          aria-label="Loading Himanshu Bhandari portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="intro-loader__grid" aria-hidden="true" />
          <div className="intro-loader__glow intro-loader__glow--one" aria-hidden="true" />
          <div className="intro-loader__glow intro-loader__glow--two" aria-hidden="true" />
          <div className="intro-loader__orbit intro-loader__orbit--one" aria-hidden="true" />
          <div className="intro-loader__orbit intro-loader__orbit--two" aria-hidden="true" />

          <div className="intro-loader__content">
            <span className="intro-loader__kicker">HB / 26 — ENGINEERING NOTEBOOK</span>
            <div className="intro-loader__lines" aria-hidden="true">
              <span className="intro-loader__line">Systems</span>
              <span className="intro-loader__line">Interfaces</span>
              <span className="intro-loader__line">
                Himanshu <em>Bhandari</em>
              </span>
            </div>
            <div className="intro-loader__footer">
              <span>Initializing field notes</span>
              <span className="intro-loader__progress" />
              <span className="intro-loader__pct">{String(progress).padStart(3, '0')}%</span>
              <button
                type="button"
                className="intro-loader__skip"
                onClick={dismiss}
              >
                Skip [Esc]
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
