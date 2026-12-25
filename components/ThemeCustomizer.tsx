'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  useThemePrefs,
  type AccentId,
  type FontMode,
  type ThemeId,
} from './ThemeProvider';

const THEMES: { id: ThemeId; label: string; swatch: string; ink: string }[] = [
  { id: 'paper', label: 'Paper', swatch: '#eeeee8', ink: '#171716' },
  { id: 'blueprint', label: 'Blueprint', swatch: '#121519', ink: '#eae7df' },
  { id: 'slate', label: 'Slate', swatch: '#e5ebef', ink: '#141d26' },
  { id: 'phosphor', label: 'Phosphor', swatch: '#0d120f', ink: '#d8e8dc' },
];

const ACCENTS: { id: AccentId; label: string; color: string }[] = [
  { id: 'terracotta', label: 'Terracotta', color: '#c7603a' },
  { id: 'cobalt', label: 'Cobalt', color: '#3b6d9c' },
  { id: 'forest', label: 'Forest', color: '#3b7a57' },
  { id: 'amber', label: 'Amber', color: '#c47d28' },
];

const FONTS: { id: FontMode; label: string }[] = [
  { id: 'technical', label: 'Tech' },
  { id: 'editorial', label: 'Serif' },
  { id: 'mono', label: 'Mono' },
];

export default function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    theme,
    accent,
    fontMode,
    gridOverlay,
    atmosphere,
    motionMode,
    setTheme,
    setAccent,
    setFontMode,
    setGridOverlay,
    setAtmosphere,
    setMotionMode,
    resetPrefs,
  } = useThemePrefs();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <div className="customizer-anchor" ref={panelRef}>
      <button
        type="button"
        className={`customizer-trigger ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-label="Customize notebook appearance"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="customizer-dot" aria-hidden="true" />
        <span>Studio</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="customizer-popover"
            role="dialog"
            aria-label="Notebook customization controls"
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="customizer-head">
              <span>NOTEBOOK STUDIO</span>
              <button type="button" className="customizer-reset" onClick={resetPrefs}>
                Reset
              </button>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Surface</span>
              <div className="customizer-swatches">
                {THEMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`swatch-btn ${theme === item.id ? 'active' : ''}`}
                    onClick={() => setTheme(item.id)}
                  >
                    <span
                      className="swatch-preview"
                      style={{ background: item.swatch, borderColor: item.ink }}
                    />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Typography</span>
              <div className="customizer-segmented">
                {FONTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`segment-btn ${fontMode === item.id ? 'active' : ''}`}
                    onClick={() => setFontMode(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-group">
              <span className="customizer-label">Accent Ink</span>
              <div className="customizer-accents">
                {ACCENTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`accent-btn ${accent === item.id ? 'active' : ''}`}
                    onClick={() => setAccent(item.id)}
                    title={item.label}
                    aria-label={`Accent ${item.label}`}
                  >
                    <span style={{ background: item.color }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="customizer-toggles">
              <button
                type="button"
                className={`toggle-row ${gridOverlay ? 'on' : ''}`}
                onClick={() => setGridOverlay(!gridOverlay)}
              >
                <span>Drafting Grid</span>
                <b>{gridOverlay ? 'ON' : 'OFF'}</b>
              </button>
              <button
                type="button"
                className={`toggle-row ${atmosphere ? 'on' : ''}`}
                onClick={() => setAtmosphere(!atmosphere)}
              >
                <span>Atmosphere Field</span>
                <b>{atmosphere ? 'ON' : 'OFF'}</b>
              </button>
              <button
                type="button"
                className={`toggle-row ${motionMode === 'full' ? 'on' : ''}`}
                onClick={() => setMotionMode(motionMode === 'full' ? 'reduced' : 'full')}
              >
                <span>Motion</span>
                <b>{motionMode === 'full' ? 'FULL' : 'REDUCED'}</b>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
