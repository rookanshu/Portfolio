'use client';

import { useEffect, useState } from 'react';

const EXIT_AT = 4700;

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const duration = media.matches ? 700 : EXIT_AT;
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="intro-loader" role="presentation" aria-label="Loading Himanshu Bhandari portfolio">
      <div className="intro-loader__grid" aria-hidden="true" />
      <div className="intro-loader__glow intro-loader__glow--one" aria-hidden="true" />
      <div className="intro-loader__glow intro-loader__glow--two" aria-hidden="true" />
      <div className="intro-loader__orbit intro-loader__orbit--one" aria-hidden="true" />
      <div className="intro-loader__orbit intro-loader__orbit--two" aria-hidden="true" />

      <div className="intro-loader__content" aria-hidden="true">
        <span className="intro-loader__kicker">HB / 26 — SOFTWARE SYSTEMS</span>
        <div className="intro-loader__lines">
          <span className="intro-loader__line">Software</span>
          <span className="intro-loader__line">Software developer</span>
          <span className="intro-loader__line">Software developer <em>&amp;</em></span>
          <span className="intro-loader__line">Software developer <em>&amp; engineer</em></span>
        </div>
        <div className="intro-loader__footer">
          <span>Loading the field notes</span>
          <span className="intro-loader__progress" />
        </div>
      </div>
    </div>
  );
}
