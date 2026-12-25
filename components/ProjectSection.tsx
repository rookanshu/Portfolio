'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, type Project } from '../app/data/portfolio';
import ProjectVisual from './ProjectVisuals';

type LensState = { project: Project; x: number; y: number } | null;

const FILTERS = [
  'All',
  'Original project',
  'Academic project',
  'Experiment',
  'Fork',
] as const;

type FilterType = (typeof FILTERS)[number];
type ViewMode = 'editorial' | 'grid';

const emptySubscribe = () => () => {};

export default function ProjectSection() {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [filter, setFilter] = useState<FilterType>('All');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('editorial');
  const [lens, setLens] = useState<LensState>(null);
  const [copiedRepo, setCopiedRepo] = useState(false);
  const lensRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === 'All' || p.provenance === filter;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, search]);

  useEffect(() => {
    const onOpenProject = (event: Event) => {
      const name = (event as CustomEvent<string>).detail;
      const found = projects.find((p) => p.name === name);
      if (found) {
        setLens({ project: found, x: window.innerWidth / 2, y: window.innerHeight / 2 });
      }
    };
    window.addEventListener('hb:open-project', onOpenProject);
    return () => window.removeEventListener('hb:open-project', onOpenProject);
  }, []);

  useEffect(() => {
    if (!lens) return;
    document.body.style.overflow = 'hidden';
    lensRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLens(null);
        triggerRef.current?.focus();
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const currentIndex = projects.findIndex((p) => p.name === lens.project.name);
        if (currentIndex === -1) return;
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (currentIndex + step + projects.length) % projects.length;
        setCopiedRepo(false);
        setLens({ ...lens, project: projects[nextIndex] });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lens]);

  function openLens(project: Project, event: React.MouseEvent<HTMLButtonElement>) {
    triggerRef.current = event.currentTarget;
    const bounds = event.currentTarget.getBoundingClientRect();
    setCopiedRepo(false);
    setLens({
      project,
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
    });
  }

  function stepLens(direction: 1 | -1) {
    if (!lens) return;
    const currentIndex = projects.findIndex((p) => p.name === lens.project.name);
    const nextIndex = (currentIndex + direction + projects.length) % projects.length;
    setCopiedRepo(false);
    setLens({ ...lens, project: projects[nextIndex] });
  }

  function copyRepo(url: string) {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedRepo(true);
    window.setTimeout(() => setCopiedRepo(false), 1800);
  }

  const totalProjects = projects.length;

  return (
    <>
      <section id="work" className="section-pad work-section">
        <div className="section-head">
          <p className="eyebrow">02 / SELECTED WORK</p>
          <h2>
            Things built
            <br />
            <span>to be examined.</span>
          </h2>
          <p>
            Repository projects, documented as context, problem, implementation, and open questions.
          </p>
        </div>

        <div className="work-toolbar">
          <div className="project-filters" role="tablist" aria-label="Filter projects by provenance">
            {FILTERS.map((item) => {
              const count =
                item === 'All'
                  ? projects.length
                  : projects.filter((p) => p.provenance === item).length;
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-tab ${active ? 'is-active' : ''}`}
                  onClick={() => setFilter(item)}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-pill"
                      className="filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="filter-label">
                    {item === 'All' ? 'All' : item.replace(' project', '')}
                    <b>{count}</b>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="work-controls">
            <input
              type="search"
              className="work-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by name or stack..."
              aria-label="Search projects"
            />
            <div className="view-toggle" role="group" aria-label="Project layout view">
              <button
                type="button"
                className={viewMode === 'editorial' ? 'active' : ''}
                onClick={() => setViewMode('editorial')}
              >
                Rows
              </button>
              <button
                type="button"
                className={viewMode === 'grid' ? 'active' : ''}
                onClick={() => setViewMode('grid')}
              >
                Index
              </button>
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="work-empty">
            <p>No repository records match &ldquo;{search}&rdquo;.</p>
            <button
              type="button"
              className="chapter-button"
              onClick={() => {
                setFilter('All');
                setSearch('');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === 'editorial' ? (
          <motion.div layout className="project-list">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`project-row ${i % 2 ? 'reverse' : ''}`}
                  key={project.name}
                >
                  <div className="project-number">
                    {project.index}
                    <span>/{String(totalProjects).padStart(2, '0')}</span>
                  </div>
                  <div className="project-main">
                    <div className="project-top">
                      <span>
                        {project.year} · {project.status}
                      </span>
                      <span>{project.provenance}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <div className="project-facts">
                      <div>
                        <b>Context</b>
                        <span>{project.context}</span>
                      </div>
                      <div>
                        <b>Problem</b>
                        <span>{project.problem}</span>
                      </div>
                      <div>
                        <b>What I built</b>
                        <span>{project.build}</span>
                      </div>
                    </div>
                    <div className="project-bottom">
                      <div className="tags">
                        {project.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                      <motion.button
                        whileHover={{ x: 3 }}
                        whileTap={{ scale: 0.97 }}
                        className="text-link project-lens-trigger"
                        type="button"
                        onClick={(event) => openLens(project, event)}
                      >
                        Open case note <span>↗</span>
                      </motion.button>
                    </div>
                  </div>
                  <ProjectVisual name={project.name} accent={project.accent} index={project.index} />
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div layout className="project-index-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="index-card"
                  key={project.name}
                >
                  <div className="index-card-top">
                    <span>
                      {project.index} / {project.provenance}
                    </span>
                    <span className={`index-accent-dot ${project.accent}`} aria-hidden="true" />
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="tags">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="index-card-action"
                    onClick={(event) => openLens(project, event)}
                  >
                    Inspect case note <span>↗</span>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {lens && (
              <motion.div
                className="lens-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                style={
                  {
                    '--lens-x': `${lens.x}px`,
                    '--lens-y': `${lens.y}px`,
                  } as React.CSSProperties
                }
                onClick={() => setLens(null)}
              >
                <motion.div
                  className="lens-panel"
                  ref={lensRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="lens-title"
                  tabIndex={-1}
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="lens-reticle" aria-hidden="true" />
                  <div className="lens-nav-bar">
                    <span className="eyebrow">
                      CASE NOTE / {lens.project.index} · {lens.project.provenance}
                    </span>
                    <div className="lens-nav-controls">
                      <button
                        type="button"
                        className="lens-step-btn"
                        onClick={() => stepLens(-1)}
                        aria-label="Previous case note"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        className="lens-step-btn"
                        onClick={() => stepLens(1)}
                        aria-label="Next case note"
                      >
                        Next →
                      </button>
                      <button
                        className="lens-close"
                        type="button"
                        aria-label="Close case note"
                        onClick={() => setLens(null)}
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  <h2 id="lens-title">{lens.project.name}</h2>
                  <p className="lens-summary">{lens.project.summary}</p>
                  <dl>
                    <div>
                      <dt>Context</dt>
                      <dd>{lens.project.context}</dd>
                    </div>
                    <div>
                      <dt>Problem</dt>
                      <dd>{lens.project.problem}</dd>
                    </div>
                    <div>
                      <dt>Build</dt>
                      <dd>{lens.project.build}</dd>
                    </div>
                  </dl>
                  <div className="lens-footer">
                    <div className="tags">
                      {lens.project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    {lens.project.repository && (
                      <div className="lens-repo-actions">
                        <button
                          type="button"
                          className="lens-step-btn"
                          onClick={() => copyRepo(lens.project.repository!)}
                        >
                          {copiedRepo ? 'Copied ✓' : 'Copy link'}
                        </button>
                        <a
                          className="text-link"
                          href={lens.project.repository}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Repository ↗
                        </a>
                      </div>
                    )}
                  </div>
                  <div className="lens-key-hints" aria-hidden="true">
                    <span>← → Step</span>
                    <span>Esc Close</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
