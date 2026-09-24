"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../../components/ScrollReveal";
import skillsData from "../data/skills.json";

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.16 } },
};

const item = {
  hidden: { y: 14, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
};

const proficiencyLevels: Record<string, { level: number; label: string }> = {
  "C++": { level: 4, label: "Intermediate" },
  Python: { level: 5, label: "Advanced  " },
  Java: { level: 4, label: "Intermediate" },
};

const toolProficiency: Record<string, { level: number; label: string }> = {
  MongoDB: { level: 3, label: "Intermediate" },
  Linux: { level: 4, label: "Intermediate" },
};

function ProficiencyBadge({
  level,
  label,
}: {
  level: number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition ${
              i < level
                ? "bg-gradient-to-r from-[#ff9f43] to-[#7c87ff] shadow-[0_0_4px_rgba(255,159,67,0.3)]"
                : "bg-slate-700"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  );
}

export default function TechPage() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={container}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <motion.div variants={item} className="mb-10">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-300">
          Stack
        </p>
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
          Tools and skills for modern product development.
        </h1>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Languages */}
        <ScrollReveal>
          <motion.div
            variants={item}
            className="glass-card p-6"
          >
            <h2 className="mb-5 text-2xl font-bold text-white">Languages</h2>
            <div className="space-y-4">
              {skillsData.languages.map((language: string) => (
                <motion.div
                  key={language}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(255, 159, 67, 0.12)",
                  }}
                  className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 px-4 py-3 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-cyan-200">
                      {language}
                    </span>
                  </div>
                  {proficiencyLevels[language] && (
                    <div className="mt-2">
                      <ProficiencyBadge
                        level={proficiencyLevels[language].level}
                        label={proficiencyLevels[language].label}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Platforms */}
        <ScrollReveal delay={0.12}>
          <motion.div
            variants={item}
            className="glass-card p-6"
          >
            <h2 className="mb-5 text-2xl font-bold text-white">Platforms</h2>
            <div className="space-y-4">
              {["Linux", ...skillsData.toolsPlatforms].map((tool: string) => (
                <motion.div
                  key={tool}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(124, 135, 255, 0.12)",
                  }}
                  className="rounded-2xl border border-violet-400/20 bg-violet-500/5 px-4 py-3 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-violet-200">{tool}</span>
                  </div>
                  {toolProficiency[tool] && (
                    <div className="mt-2">
                      <ProficiencyBadge
                        level={toolProficiency[tool].level}
                        label={toolProficiency[tool].label}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Soft Skills */}
        <ScrollReveal delay={0.24}>
          <motion.div
            variants={item}
            className="glass-card p-6"
          >
            <h2 className="mb-5 text-2xl font-bold text-white">Soft Skills</h2>
            <div className="space-y-4">
              {skillsData.softSkills.map((skill: string) => (
                <motion.div
                  key={skill}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(16, 185, 129, 0.12)",
                  }}
                  className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 px-4 py-3 transition"
                >
                  <span className="font-medium text-emerald-200">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </motion.section>
  );
}
