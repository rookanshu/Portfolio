'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';

export type ThemeId = 'paper' | 'blueprint' | 'slate' | 'phosphor';
export type AccentId = 'terracotta' | 'cobalt' | 'forest' | 'amber';
export type FontMode = 'technical' | 'editorial' | 'mono';
export type MotionMode = 'full' | 'reduced';

type ThemePrefs = {
  theme: ThemeId;
  accent: AccentId;
  fontMode: FontMode;
  gridOverlay: boolean;
  atmosphere: boolean;
  motionMode: MotionMode;
};

type ThemeContextValue = ThemePrefs & {
  setTheme: (theme: ThemeId) => void;
  setAccent: (accent: AccentId) => void;
  setFontMode: (fontMode: FontMode) => void;
  setGridOverlay: (enabled: boolean) => void;
  setAtmosphere: (enabled: boolean) => void;
  setMotionMode: (mode: MotionMode) => void;
  resetPrefs: () => void;
};

export const DEFAULT_PREFS: ThemePrefs = {
  theme: 'paper',
  accent: 'terracotta',
  fontMode: 'technical',
  gridOverlay: true,
  atmosphere: true,
  motionMode: 'full',
};

export const STORAGE_KEY = 'hb-portfolio-prefs-v2';

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<ThemePrefs>(DEFAULT_PREFS);
  const hydratedRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ThemePrefs>;
          setPrefs((prev) => ({
            theme: parsed.theme ?? prev.theme,
            accent: parsed.accent ?? prev.accent,
            fontMode: parsed.fontMode ?? prev.fontMode,
            gridOverlay:
              typeof parsed.gridOverlay === 'boolean' ? parsed.gridOverlay : prev.gridOverlay,
            atmosphere:
              typeof parsed.atmosphere === 'boolean' ? parsed.atmosphere : prev.atmosphere,
            motionMode: parsed.motionMode ?? prev.motionMode,
          }));
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
      hydratedRef.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', prefs.theme);
    root.setAttribute('data-accent', prefs.accent);
    root.setAttribute('data-font', prefs.fontMode);
    root.setAttribute('data-grid', prefs.gridOverlay ? 'on' : 'off');
    root.setAttribute('data-atmosphere', prefs.atmosphere ? 'on' : 'off');
    if (hydratedRef.current) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch {
        // Ignore storage errors
      }
    }
  }, [prefs]);

  const value: ThemeContextValue = {
    ...prefs,
    setTheme: (theme) => setPrefs((p) => ({ ...p, theme })),
    setAccent: (accent) => setPrefs((p) => ({ ...p, accent })),
    setFontMode: (fontMode) => setPrefs((p) => ({ ...p, fontMode })),
    setGridOverlay: (gridOverlay) => setPrefs((p) => ({ ...p, gridOverlay })),
    setAtmosphere: (atmosphere) => setPrefs((p) => ({ ...p, atmosphere })),
    setMotionMode: (motionMode) => setPrefs((p) => ({ ...p, motionMode })),
    resetPrefs: () => setPrefs(DEFAULT_PREFS),
  };

  return (
    <ThemeContext.Provider value={value}>
      <MotionConfig reducedMotion={prefs.motionMode === 'reduced' ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useThemePrefs() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemePrefs must be used inside ThemeProvider');
  }
  return ctx;
}
