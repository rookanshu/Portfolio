'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeCustomizer from './ThemeCustomizer';
import { openCommandPalette } from './CommandPalette';

const links = [
  { number: '01', label: 'Intro', id: 'intro', href: '/#intro' },
  { number: '02', label: 'Selected work', id: 'work', href: '/#work' },
  { number: '03', label: 'Systems', id: 'systems', href: '/#systems' },
  { number: '04', label: 'Process', id: 'process', href: '/#process' },
  { number: '05', label: 'Field notes', id: 'notes', href: '/#notes' },
  { number: '06', label: 'About', id: 'about', href: '/#about' },
  { number: '07', label: 'Contact', id: 'contact', href: '/contact' },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('intro');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <Link className="wordmark" href="/" onClick={close}>
        HB<span>/26</span>
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.slice(1, -1).map(({ number, label, id, href }) => {
          const isActive = active === id;
          return (
            <Link
              className={isActive ? 'active' : ''}
              href={href}
              key={id}
              onClick={close}
            >
              {number} {label}
              {isActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="nav-underline"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  aria-hidden="true"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="palette-trigger"
          onClick={openCommandPalette}
          aria-label="Open command palette"
        >
          <span>Index</span>
          <kbd>⌘K</kbd>
        </button>
        <ThemeCustomizer />
        <a
          className="header-cta"
          href="https://github.com/rookanshu/"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span>↗</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map(({ number, label, id, href }) => (
              <Link href={href} key={id} onClick={close}>
                <small>{number}</small>
                {label}
                <span>↘</span>
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
