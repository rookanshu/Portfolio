"use client";

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/tech', label: 'Tech Stack' },
];

const projectSubNav = [
  { href: '/projects', label: 'Overview' },
  { href: '/projects', label: 'Featured' },
  { href: '/projects', label: 'Case Studies' },
  { href: '/projects', label: 'Open Source' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProjectsMenu, setShowProjectsMenu] = useState(false);

  useEffect(() => {
    setShowProjectsMenu(false);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9f43] via-[#ffbf69] to-[#7c87ff] font-bold text-slate-950 shadow-lg shadow-[#ff9f43]/30">
            K
          </div>
          <span className="text-lg font-semibold tracking-wide text-white">Kex</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            if (item.label === 'Projects') {
              return (
                <div key={item.href} className="relative">
                  <button
                    type="button"
                    onClick={() => setShowProjectsMenu((prev) => !prev)}
                    className="flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
                  >
                    {item.label}
                    <span className={`text-xs transition-transform duration-200 ${showProjectsMenu ? 'rotate-180' : ''}`}>
                      ▾
                    </span>
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setShowProjectsMenu(false)}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <Link
            href="/projects"
            onClick={() => setShowProjectsMenu(false)}
            className="rounded-full border border-[#ff9f43]/60 bg-[#ff9f43]/10 px-4 py-2 text-sm font-semibold text-[#ffbf69] transition hover:border-[#ffbf69] hover:bg-[#ff9f43]/20"
          >
            View Work
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex rounded-lg border border-white/10 p-2 text-slate-200 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="text-lg">{isOpen ? '✕' : '☰'}</span>
        </button>
      </nav>

      <AnimatePresence>
        {showProjectsMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-white/10 bg-slate-950/95"
          >
            <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
              {projectSubNav.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setShowProjectsMenu(false)}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-[#ff9f43]/40 hover:bg-[#ff9f43]/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-white/10 bg-slate-950/95 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setIsOpen(false);
                  setShowProjectsMenu(false);
                }}
                className="rounded-lg px-3 py-2 text-sm text-slate-200 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
