'use client';

import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from '../app/data/portfolio';

type LensState = { project: Project; x: number; y: number } | null;

function ProjectVisual({ accent, index }: { accent: string; index: string }) {
  return <div className={`project-visual ${accent}`} aria-label={`Technical visual for project ${index}`} role="img"><span className="visual-axis axis-x" /><span className="visual-axis axis-y" /><span className="visual-node n1" /><span className="visual-node n2" /><span className="visual-node n3" /><span className="visual-label">{index} / SYSTEM MAP</span></div>;
}

export default function ProjectSection() {
  const [lens, setLens] = useState<LensState>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lens) return;
    document.body.style.overflow = 'hidden';
    lensRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setLens(null); triggerRef.current?.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [lens]);

  function openLens(project: Project, event: React.MouseEvent<HTMLButtonElement>) {
    triggerRef.current = event.currentTarget;
    const bounds = event.currentTarget.getBoundingClientRect();
    setLens({ project, x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 });
  }

  const totalProjects = projects.length;

  return <>
    <section id="work" className="section-pad work-section"><div className="section-head"><p className="eyebrow">02 / SELECTED WORK</p><h2>Things built<br /><span>to be examined.</span></h2><p>Repository projects, documented as context, problem, implementation, and open questions.</p></div><div className="project-list">{projects.map((project, i) => <article className={`project-row ${i % 2 ? 'reverse' : ''}`} key={project.name}><div className="project-number">{project.index}<span>/{String(totalProjects).padStart(2, '0')}</span></div><div className="project-main"><div className="project-top"><span>{project.year} · {project.status}</span><span>{project.provenance}</span></div><h3>{project.name}</h3><p className="project-summary">{project.summary}</p><div className="project-facts"><div><b>Context</b><span>{project.context}</span></div><div><b>Problem</b><span>{project.problem}</span></div><div><b>What I built</b><span>{project.build}</span></div></div><div className="project-bottom"><div className="tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><button className="text-link project-lens-trigger" type="button" onClick={(event) => openLens(project, event)}>Open case note <span>↗</span></button></div></div><ProjectVisual accent={project.accent} index={project.index} /></article>)}</div></section>
    {lens && <div className="lens-overlay" style={{ '--lens-x': `${lens.x}px`, '--lens-y': `${lens.y}px` } as React.CSSProperties} onClick={() => setLens(null)}><div className="lens-panel" ref={lensRef} role="dialog" aria-modal="true" aria-labelledby="lens-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}><div className="lens-reticle" aria-hidden="true" /><button className="lens-close" type="button" aria-label="Close case note" onClick={() => setLens(null)}>×</button><p className="eyebrow">CASE NOTE / {lens.project.index}</p><h2 id="lens-title">{lens.project.name}</h2><p className="lens-summary">{lens.project.summary}</p><dl><div><dt>Context</dt><dd>{lens.project.context}</dd></div><div><dt>Problem</dt><dd>{lens.project.problem}</dd></div><div><dt>Build</dt><dd>{lens.project.build}</dd></div></dl><div className="lens-footer"><div className="tags">{lens.project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>{lens.project.repository && <a className="text-link" href={lens.project.repository} target="_blank" rel="noreferrer">Repository ↗</a>}</div></div></div>}
  </>;
}
