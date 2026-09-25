'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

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
    <header className="site-header">
      <Link className="wordmark" href="/" onClick={close}>HB<span>/26</span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.slice(1, -1).map(({ number, label, id, href }) => (
          <Link className={active === id ? 'active' : ''} href={href} key={id} onClick={close}>
            {number} {label}
          </Link>
        ))}
      </nav>
      <a className="header-cta" href="https://github.com/rookanshu/" target="_blank" rel="noreferrer">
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
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
          {links.map(({ number, label, id, href }) => (
            <Link href={href} key={id} onClick={close}>
              <small>{number}</small>
              {label}
              <span>↘</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
