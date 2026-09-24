"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../../components/ScrollReveal";
import cgpaData from "../data/cgpa.json";
import educationData from "../data/education.json";
import skillsData from "../data/skills.json";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const languageProficiency: Record<string, number> = {
  "C++": 4,
  Python: 5,
  Java: 4,
};

function ProficiencyDots({ level }: { level: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-2.5 w-2.5 rounded-full transition ${
            i < level
              ? "bg-gradient-to-r from-[#ff9f43] to-[#7c87ff] shadow-[0_0_6px_rgba(255,159,67,0.4)]"
              : "bg-slate-700"
          }`}
        />
      ))}
    </div>
  );
}

export default function AboutPage() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <motion.div variants={itemVariants} className="mb-10">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
          About
        </p>
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
          Driven by curiosity, built for impact.
        </h1>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ScrollReveal>
          <div className="glass-card p-6 shadow-xl shadow-slate-950/40">
            <h2 className="mb-4 text-2xl font-bold text-white">Profile</h2>
            <p className="text-base leading-8 text-slate-300">
              I am a Computer Science student focused on building products that
              balance technical depth with real-world usability. My work centers
              on software engineering, problem solving, system design, and
              crafting polished digital experiences that are functional,
              efficient, and user-centered.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: "CGPA",
                  value: `${cgpaData.cgpa}/${cgpaData.scale}`,
                  size: "text-2xl",
                },
                {
                  label: "Degree",
                  value: "B.Tech CSE",
                  size: "text-lg",
                },
                {
                  label: "Focus",
                  value: "Software Engineering",
                  size: "text-lg",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="glass-card-hover rounded-2xl border border-white/10 bg-slate-800/80 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {card.label}
                  </p>
                  <p className={`mt-2 ${card.size} font-bold text-white`}>
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="glass-card border-cyan-400/20 bg-cyan-500/5 p-6">
            <h2 className="mb-5 text-2xl font-bold text-white">
              Key Strengths
            </h2>
            <div className="space-y-4 text-slate-200">
              {skillsData.softSkills.map((skill: string, i: number) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass-card-hover rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* ──────── Education Timeline ──────── */}
      <ScrollReveal>
        <div className="mt-12">
          <h2 className="mb-8 text-2xl font-bold text-white">Education</h2>
          <div className="relative ml-4 border-l-2 border-[#7c87ff]/30 pl-8 space-y-8">
            {educationData.map((edu: any, idx: number) => (
              <ScrollReveal key={idx} delay={idx * 0.12}>
                <div className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[2.55rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#7c87ff] bg-slate-950">
                    <div className="h-2 w-2 rounded-full bg-[#7c87ff]" />
                  </div>

                  <div className="glass-card glass-card-hover p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-lg font-semibold text-white">
                        {edu.degree}
                      </p>
                      <span className="rounded-full border border-[#7c87ff]/30 bg-[#7c87ff]/10 px-2.5 py-1 text-xs text-[#a9b6ff]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-2 text-slate-300">{edu.institution}</p>
                    {edu.location && (
                      <p className="text-sm text-slate-400">{edu.location}</p>
                    )}
                    {edu.cgpa && (
                      <p className="mt-2 text-sm text-cyan-300">
                        CGPA: {edu.cgpa}/{edu.scale}
                      </p>
                    )}
                    {edu.percentage && (
                      <p className="mt-2 text-sm text-cyan-300">
                        Percentage: {edu.percentage}%
                      </p>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* ──────── Languages with Proficiency ──────── */}
      <ScrollReveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="glass-card p-6">
            <h2 className="mb-5 text-2xl font-bold text-white">Languages</h2>
            <div className="space-y-4">
              {skillsData.languages.map((lang: string, i: number) => (
                <ScrollReveal key={lang} delay={i * 0.1}>
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-800/60 px-4 py-3">
                    <span className="font-medium text-white">{lang}</span>
                    <ProficiencyDots
                      level={languageProficiency[lang] || 3}
                    />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="mb-5 text-2xl font-bold text-white">
              Tools & Platforms
            </h2>
            <div className="flex flex-wrap gap-3">
              {skillsData.toolsPlatforms.map((tool: string) => (
                <span
                  key={tool}
                  className="rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-400/50 hover:bg-violet-500/20"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </motion.section>
  );
}
