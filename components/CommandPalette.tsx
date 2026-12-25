'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { projects } from '../app/data/portfolio';
import { useThemePrefs, type AccentId, type ThemeId } from './ThemeProvider';

type CommandItem = {
  id: string;
  group: 'Chapters' | 'Case Notes' | 'Appearance' | 'Actions';
  label: string;
  hint: string;
  action: () => void;
};

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent('hb:open-palette'));
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { setTheme, setAccent, gridOverlay, setGridOverlay, motionMode, setMotionMode } =
    useThemePrefs();

  const flashToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  const items = useMemo<CommandItem[]>(() => {
    const goChapter = (hash: string) => {
      if (window.location.pathname === '/') {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push(`/${hash}`);
      }
    };

    const chapters: CommandItem[] = [
      { id: 'c-1', group: 'Chapters', label: '01 · Position / Intro', hint: '#intro', action: () => goChapter('#intro') },
      { id: 'c-2', group: 'Chapters', label: '02 · Selected work', hint: '#work', action: () => goChapter('#work') },
      { id: 'c-3', group: 'Chapters', label: '03 · Systems architecture', hint: '#systems', action: () => goChapter('#systems') },
      { id: 'c-4', group: 'Chapters', label: '04 · Engineering process', hint: '#process', action: () => goChapter('#process') },
      { id: 'c-5', group: 'Chapters', label: '05 · Field notes', hint: '#notes', action: () => goChapter('#notes') },
      { id: 'c-6', group: 'Chapters', label: '06 · About & academic record', hint: '#about', action: () => goChapter('#about') },
      { id: 'c-7', group: 'Chapters', label: '07 · Contact channel', hint: '/contact', action: () => router.push('/contact') },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `p-${p.name}`,
      group: 'Case Notes',
      label: `${p.index} · ${p.name}`,
      hint: p.provenance,
      action: () => {
        if (window.location.pathname !== '/') {
          router.push('/#work');
          window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent('hb:open-project', { detail: p.name }));
          }, 420);
        } else {
          window.dispatchEvent(new CustomEvent('hb:open-project', { detail: p.name }));
        }
      },
    }));

    const themes: { id: ThemeId; label: string }[] = [
      { id: 'paper', label: 'Theme: Editorial Paper' },
      { id: 'blueprint', label: 'Theme: Blueprint Dark' },
      { id: 'slate', label: 'Theme: Drafting Slate' },
      { id: 'phosphor', label: 'Theme: Phosphor Mono' },
    ];
    const accents: { id: AccentId; label: string }[] = [
      { id: 'terracotta', label: 'Accent: Terracotta' },
      { id: 'cobalt', label: 'Accent: Cobalt' },
      { id: 'forest', label: 'Accent: Forest' },
      { id: 'amber', label: 'Accent: Amber' },
    ];

    const appearance: CommandItem[] = [
      ...themes.map((t) => ({
        id: `t-${t.id}`,
        group: 'Appearance' as const,
        label: t.label,
        hint: 'Surface',
        action: () => {
          setTheme(t.id);
          flashToast(`Switched to ${t.label.replace('Theme: ', '')}`);
        },
      })),
      ...accents.map((a) => ({
        id: `a-${a.id}`,
        group: 'Appearance' as const,
        label: a.label,
        hint: 'Ink',
        action: () => {
          setAccent(a.id);
          flashToast(`Accent set to ${a.label.replace('Accent: ', '')}`);
        },
      })),
      {
        id: 'grid',
        group: 'Appearance',
        label: `${gridOverlay ? 'Hide' : 'Show'} drafting grid overlay`,
        hint: 'Grid',
        action: () => setGridOverlay(!gridOverlay),
      },
      {
        id: 'motion',
        group: 'Appearance',
        label: motionMode === 'full' ? 'Switch to reduced motion' : 'Switch to full motion',
        hint: 'Motion',
        action: () => setMotionMode(motionMode === 'full' ? 'reduced' : 'full'),
      },
    ];

    const actions: CommandItem[] = [
      {
        id: 'act-gh',
        group: 'Actions',
        label: 'Open GitHub profile (rookanshu)',
        hint: 'External ↗',
        action: () => window.open('https://github.com/rookanshu/', '_blank', 'noreferrer'),
      },
      {
        id: 'act-copy-gh',
        group: 'Actions',
        label: 'Copy GitHub URL to clipboard',
        hint: 'Copy',
        action: () => {
          navigator.clipboard?.writeText('https://github.com/rookanshu/').catch(() => {});
          flashToast('Copied GitHub URL');
        },
      },
      {
        id: 'act-copy-site',
        group: 'Actions',
        label: 'Copy portfolio link',
        hint: 'Copy',
        action: () => {
          navigator.clipboard?.writeText(window.location.origin).catch(() => {});
          flashToast('Copied portfolio link');
        },
      },
      {
        id: 'act-about',
        group: 'Actions',
        label: 'Open standalone /about dossier',
        hint: '/about',
        action: () => router.push('/about'),
      },
      {
        id: 'act-projects',
        group: 'Actions',
        label: 'Open standalone /projects archive',
        hint: '/projects',
        action: () => router.push('/projects'),
      },
      {
        id: 'act-tech',
        group: 'Actions',
        label: 'Open standalone /tech stack map',
        hint: '/tech',
        action: () => router.push('/tech'),
      },
    ];

    return [...chapters, ...projectItems, ...appearance, ...actions];
  }, [router, setTheme, setAccent, gridOverlay, setGridOverlay, motionMode, setMotionMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    const onOpenEvent = () => {
      setOpen(true);
      setQuery('');
      setSelectedIndex(0);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => {
          if (!v) {
            setQuery('');
            setSelectedIndex(0);
          }
          return !v;
        });
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('hb:open-palette', onOpenEvent);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hb:open-palette', onOpenEvent);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const runItem = (item: CommandItem) => {
    setOpen(false);
    item.action();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      runItem(filtered[selectedIndex]);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="palette-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="palette-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="palette-input-row">
                <span className="palette-prompt" aria-hidden="true">
                  /
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to a chapter, case note, theme, or action..."
                  aria-label="Search commands"
                />
                <kbd>ESC</kbd>
              </div>

              <div className="palette-list" role="listbox">
                {filtered.length === 0 ? (
                  <div className="palette-empty">No matching notebook entries.</div>
                ) : (
                  filtered.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={idx === selectedIndex}
                      className={`palette-item ${idx === selectedIndex ? 'is-selected' : ''}`}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => runItem(item)}
                    >
                      <span className="palette-item-group">{item.group}</span>
                      <span className="palette-item-label">{item.label}</span>
                      <span className="palette-item-hint">{item.hint}</span>
                    </button>
                  ))
                )}
              </div>

              <div className="palette-footer">
                <span>↑↓ Navigate</span>
                <span>↵ Execute</span>
                <span>⌘K Toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="notebook-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
