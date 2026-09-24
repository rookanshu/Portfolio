"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import ScrollReveal from "../../components/ScrollReveal";
import projectsData from "../data/projects.json";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  // Collect all unique technologies
  const allTechs = useMemo(() => {
    const techSet = new Set<string>();
    projectsData.forEach((project: any) => {
      project.technologies.forEach((t: string) => techSet.add(t));
    });
    return ["All", ...Array.from(techSet)];
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    return projectsData.filter((p: any) =>
      p.technologies.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <motion.div variants={cardVariants} className="mb-10">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
          Selected Work
        </p>
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
          Practical product work with measurable impact.
        </h1>
      </motion.div>

      {/* ──────── Filter Bar ──────── */}
      <motion.div
        variants={cardVariants}
        className="mb-8 flex flex-wrap gap-2"
      >
        {allTechs.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setActiveFilter(tech)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === tech
                ? "border border-[#ff9f43]/60 bg-[#ff9f43]/15 text-[#ffbf69] shadow-[0_0_12px_rgba(255,159,67,0.15)]"
                : "border border-white/10 bg-white/5 text-slate-300 hover:border-[#ff9f43]/30 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tech}
          </button>
        ))}
      </motion.div>

      {/* ──────── Project Grid ──────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="grid gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project: any, idx: number) => (
            <ScrollReveal key={`${activeFilter}-${idx}`} delay={idx * 0.1}>
              <motion.article
                whileHover={{ y: -6, scale: 1.01 }}
                className="glow-border glass-card glass-card-hover group p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
                    {project.date}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white">
                  {project.title}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className={`rounded-full border px-2.5 py-1 text-xs transition ${
                        activeFilter === tech
                          ? "border-[#ff9f43]/40 bg-[#ff9f43]/10 text-[#ffbf69]"
                          : "border-white/10 bg-slate-800 text-slate-200"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.highlights && (
                  <div className="mt-5 overflow-hidden">
                    <ul className="space-y-2 text-sm text-slate-300">
                      {project.highlights.map(
                        (highlight: string, i: number) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                            <span>{highlight}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </motion.article>
            </ScrollReveal>
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredProjects.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg text-slate-400">
            No projects match the selected filter.
          </p>
        </div>
      )}
    </motion.section>
  );
}
