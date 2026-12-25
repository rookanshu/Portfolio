'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const PHASES = [
  {
    number: '01',
    title: 'Frame',
    summary: 'Name the problem before choosing the shape of the solution.',
    artifact: 'Problem statement, constraints, domain entities & non-goals.',
    example: 'Mapped passenger → route → seat → waiting queue before writing UI.',
  },
  {
    number: '02',
    title: 'Build',
    summary: 'Keep the core path small enough to understand and change.',
    artifact: 'Modular domain classes, thin route handlers & predictable state.',
    example: 'Separated scheduling algorithms from Gantt rendering in Python.',
  },
  {
    number: '03',
    title: 'Inspect',
    summary: 'Use the output—traces, states, records—to test the model.',
    artifact: 'Visual execution traces, edge-case tables & reproducible runs.',
    example: 'Compared FCFS, SJF, RR, and Priority visually across workloads.',
  },
  {
    number: '04',
    title: 'Record',
    summary: 'Leave the reasoning where the next person can find it.',
    artifact: 'Architecture docs, trade-off logs & concise READMEs.',
    example: 'Documented provenance and forks openly across all 11 repos.',
  },
] as const;

export default function ProcessGrid() {
  const [selected, setSelected] = useState(0);
  const current = PHASES[selected];

  return (
    <div className="process-wrap">
      <div className="process-grid">
        {PHASES.map((phase, idx) => {
          const active = idx === selected;
          return (
            <motion.button
              key={phase.number}
              type="button"
              className={`process-card ${active ? 'is-active' : ''}`}
              onClick={() => setSelected(idx)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={active}
            >
              <span>{phase.number}</span>
              <h3>{phase.title}</h3>
              <p>{phase.summary}</p>
              <i className="process-indicator" aria-hidden="true">
                {active ? 'Active stage ●' : 'Inspect →'}
              </i>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.number}
          className="process-detail-bar"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span>Stage {current.number} / Artifact</span>
            <strong>{current.artifact}</strong>
          </div>
          <div>
            <span>Applied in practice</span>
            <p>{current.example}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
