"use client";

import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import ScrollReveal from "../components/ScrollReveal";
import projectsData from "./data/projects.json";

const statCards = [
  { label: "Projects Delivered", value: "12+" },
  { label: "Core Stack", value: "9" },
  { label: "Focus Area", value: "AI + Product" },
];

const featuredSkills = [
  "Python",
  "C++",
  "Java",
  "MongoDB",
  "Problem Solving",
  "System Design",
];

const whatIDo = [
  {
    title: "Product Engineering",
    description:
      "End-to-end development of user-centric digital products, from architecture to polished interfaces.",
    gradient: "from-[#ff9f43] to-[#ffbf69]",
  },
  {
    title: "System Design",
    description:
      "Designing scalable, reliable systems with clean architecture and thoughtful trade-offs.",
    gradient: "from-[#7c87ff] to-[#a9b6ff]",
  },
  {
    title: "AI Integration",
    description:
      "Building intelligent features powered by NLP, machine learning, and modern AI frameworks.",
    gradient: "from-[#f472b6] to-[#c084fc]",
  },
];

const TYPING_TEXTS = [
  "reliable, user-first digital products",
  "scalable backend systems",
  "AI-powered experiences",
];

function TypingEffect() {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const current = TYPING_TEXTS[textIndex];

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < current.length) {
            setCharIndex((prev) => prev + 1);
          } else {
            // Pause, then start deleting
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((prev) => prev - 1);
          } else {
            setIsDeleting(false);
            setTextIndex((prev) => (prev + 1) % TYPING_TEXTS.length);
          }
        }
      },
      isDeleting ? 30 : 60
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, current.length, textIndex]);

  return (
    <span className="bg-gradient-to-r from-[#ffb870] via-[#ff9f43] to-[#7c87ff] bg-clip-text text-transparent">
      {current.slice(0, charIndex)}
      <span
        className="ml-0.5 inline-block w-[3px] bg-[#ff9f43]"
        style={{ animation: "blink-caret 0.8s step-end infinite", height: "1em", verticalAlign: "text-bottom" }}
      />
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Home() {
  const featuredProjects = projectsData.slice(0, 2);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      {/* ──────── Hero Section ──────── */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid items-center gap-10 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:py-20"
      >
        <motion.div variants={itemVariants} className="space-y-8">
          <div className="inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff9f43]/30 bg-[#ff9f43]/10 px-3 py-1 text-sm font-medium text-[#ffbf69]">
              <span className="h-2 w-2 rounded-full bg-[#ff9f43] animate-pulse" />
              Open to opportunities
            </span>
          </div>

          <div className="space-y-5">
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-[0.35em] text-slate-400"
            >
              Computer Science Student • Software Developer
            </motion.p>
            <motion.h1
              variants={itemVariants}
              className="max-w-xl text-5xl font-black tracking-tight text-white sm:text-6xl"
            >
              Building <TypingEffect />
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-lg leading-8 text-slate-300"
            >
              I design and build thoughtful software experiences that combine
              clean architecture, business value, and practical problem-solving.
            </motion.p>
          </div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="group relative rounded-full bg-gradient-to-r from-[#ff9f43] to-[#7c87ff] px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-[#ff9f43]/25 transition hover:scale-[1.02] hover:shadow-[#ff9f43]/40"
            >
              <span className="relative z-10">Explore Projects</span>
            </Link>
            <Link
              href="mailto:hello@kex.dev"
              className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-2.5 py-2 text-sm font-semibold text-white transition hover:border-[#ffbf69]/40 hover:bg-white/10"
            >
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-slate-900/80 shadow-[0_0_20px_rgba(255,159,67,0.35)] transition group-hover:scale-105">
                <DotLottieReact
                  src="https://lottie.host/ac6a31c7-e815-4d3b-b698-9f6611f9ce78/cHyHPh7m6A.json"
                  loop
                  autoplay
                  speed={1.2}
                  style={{
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                  }}
                  className="pointer-events-none"
                />
              </span>
              Connect to me
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#ffbf69]/40 hover:bg-white/10"
            >
              About Me
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 pt-2"
          >
            {featuredSkills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.08 }}
                className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#ff9f43]/30 hover:bg-slate-800/80"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#ff9f43]/20 via-[#7c87ff]/20 to-transparent blur-3xl" />
          <div className="glass-card relative overflow-hidden p-6 shadow-2xl shadow-slate-950/60">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-slate-400">Profile Overview</span>
              <span className="rounded-full border border-[#7c87ff]/40 bg-[#7c87ff]/10 px-2 py-1 text-xs text-[#a9b6ff]">
                Online
              </span>
            </div>

            <div className="space-y-4">
              {statCards.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  className="glass-card-hover rounded-2xl border border-white/10 bg-slate-800/80 p-4 transition hover:border-[#ffbf69]/35 hover:bg-slate-800"
                >
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{item.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#ff9f43]/20 bg-[#ff9f43]/5 p-4 pb-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#ffbf69]">
                Current Focus
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                AI-powered experiences, scalable platforms, and product-focused
                engineering.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* ──────── What I Do ──────── */}
      <ScrollReveal>
        <section>
          <div className="mb-10">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#ffbf69]">
              Expertise
            </p>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              What I Do
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {whatIDo.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.12}>
                <div className="glass-card glass-card-hover group p-6">
                  <div
                    className={`mb-4 h-1 w-12 rounded-full bg-gradient-to-r ${item.gradient}`}
                  />
                  <h3 className="text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ──────── Featured Projects ──────── */}
      <ScrollReveal>
        <section>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#a9b6ff]">
                Selected Work
              </p>
              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden text-sm font-medium text-[#ffbf69] transition hover:text-[#ff9f43] sm:block"
            >
              View All →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project: any, idx: number) => (
              <ScrollReveal key={idx} delay={idx * 0.15}>
                <div className="glow-border glass-card glass-card-hover group p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#ff9f43]/30 bg-[#ff9f43]/10 px-2.5 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#ffbf69]">
                      {project.date}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <Link
            href="/projects"
            className="mt-6 block text-center text-sm font-medium text-[#ffbf69] transition hover:text-[#ff9f43] sm:hidden"
          >
            View All Projects →
          </Link>
        </section>
      </ScrollReveal>
    </div>
  );
}
