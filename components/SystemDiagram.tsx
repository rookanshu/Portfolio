'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NODES = [
  {
    id: 'USER',
    title: 'Intent & Input',
    seam: 'Action constraints, keyboard focus, and explicit feedback before mutation.',
    signal: '01 / INPUT',
  },
  {
    id: 'FRONTEND',
    title: 'Interface Layer',
    seam: 'Deterministic state projection, optimistic cues, and legible error surfaces.',
    signal: '02 / VIEW',
  },
  {
    id: 'LOGIC',
    title: 'Domain Rules',
    seam: 'Pure transitions, scheduling queues, and bounded edge-case validation.',
    signal: '03 / ENGINE',
  },
  {
    id: 'DATA',
    title: 'Persistence & Trace',
    seam: 'Inspectable records, seat/route schemas, and verifiable state snapshots.',
    signal: '04 / STORE',
  },
] as const;

export default function SystemDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NODES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const activeNode = NODES[activeIndex];

  return (
    <div className="system-diagram-wrap">
      <div className="system-diagram">
        <div className="diagram-line" />
        <motion.div
          className="diagram-pulse"
          animate={{
            left: `${12 + activeIndex * 25}%`,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          aria-hidden="true"
        />

        {NODES.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.button
              key={node.id}
              type="button"
              className={`diagram-node ${isActive ? 'active' : ''}`}
              onClick={() => {
                setAutoCycle(false);
                setActiveIndex(index);
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.96 }}
              aria-pressed={isActive}
            >
              {node.id}
            </motion.button>
          );
        })}

        <div className="diagram-meta-bar">
          <span className="diagram-caption">A useful system exposes its seams.</span>
          <button
            type="button"
            className="diagram-cycle-btn"
            onClick={() => setAutoCycle((v) => !v)}
          >
            {autoCycle ? 'Pause trace' : 'Auto trace'}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          className="diagram-inspector"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>{activeNode.signal}</span>
          <strong>{activeNode.title}</strong>
          <p>{activeNode.seam}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
