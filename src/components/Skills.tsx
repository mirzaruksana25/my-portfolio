"use client";

import type { ElementType } from "react";
import { motion } from "framer-motion";

import {
  Monitor,
  Server,
  Code2,
  Wrench,
  Sparkles,
  Lightbulb,
  CheckCircle2,
  ShieldCheck,
  Network,
  KeyRound,
} from "lucide-react";

import { VscCode } from "react-icons/vsc";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDaisyui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiC,
  SiCplusplus,
  SiOpenjdk,
  SiPython,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
  SiNetlify,
} from "@icons-pack/react-simple-icons";

type Skill = {
  name: string;
  description: string;
  level: number;
  icon: ElementType;
  secondIcon?: ElementType;
};

type Category = {
  number: string;
  title: string;
  subtitle: string;
  icon: ElementType;
  skills: Skill[];
};

const categories: Category[] = [
  {
    number: "01",
    title: "Programming Fundamentals",
    subtitle: "Languages, Core Concepts & Problem Solving",
    icon: Code2,
    skills: [
      {
        name: "C / C++",
        description: "Programming fundamentals and OOP concepts",
        level: 70,
        icon: SiC,
        secondIcon: SiCplusplus,
      },
      {
        name: "Java / Python",
        description: "Core programming and logical implementation",
        level: 65,
        icon: SiOpenjdk,
        secondIcon: SiPython,
      },
      {
        name: "Data Structures & Algorithms",
        description: "Data organization and algorithmic logic",
        level: 60,
        icon: Code2,
      },
      {
        name: "OOP & Problem Solving",
        description: "Classes, objects and logical thinking",
        level: 70,
        icon: Lightbulb,
      },
    ],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Building Modern & Responsive User Interfaces",
    icon: Monitor,
    skills: [
      {
        name: "HTML5 / CSS3",
        description: "Semantic structure and responsive styling",
        level: 88,
        icon: SiHtml5,
        secondIcon: SiCss,
      },
      {
        name: "JavaScript / TypeScript",
        description: "ES6+, DOM manipulation and type safety",
        level: 78,
        icon: SiJavascript,
        secondIcon: SiTypescript,
      },
      {
        name: "React / Next.js",
        description: "Components, hooks and application routing",
        level: 78,
        icon: SiReact,
        secondIcon: SiNextdotjs,
      },
      {
        name: "Tailwind CSS / DaisyUI",
        description: "Responsive styling and reusable UI components",
        level: 80,
        icon: SiTailwindcss,
        secondIcon: SiDaisyui,
      },
    ],
  },
  {
    number: "03",
    title: "Backend & Database",
    subtitle: "Exploring Server-Side Development",
    icon: Server,
    skills: [
      {
        name: "Node.js / Express.js",
        description: "Server-side JavaScript and backend routing",
        level: 68,
        icon: SiNodedotjs,
        secondIcon: SiExpress,
      },
      {
        name: "MongoDB / MySQL",
        description: "Document and relational database fundamentals",
        level: 68,
        icon: SiMongodb,
        secondIcon: SiMysql,
      },
      {
        name: "REST API",
        description: "API endpoints and client-server communication",
        level: 70,
        icon: Network,
      },
      {
        name: "JWT / Better Auth",
        description: "Authentication integration and token concepts",
        level: 63,
        icon: KeyRound,
        secondIcon: ShieldCheck,
      },
    ],
  },
  {
    number: "04",
    title: "Tools & Platforms",
    subtitle: "Development Workflow & Deployment",
    icon: Wrench,
    skills: [
      {
        name: "Git / GitHub",
        description: "Version control and repository management",
        level: 78,
        icon: SiGit,
        secondIcon: SiGithub,
      },
      {
        name: "VS Code",
        description: "Code editing and development workflow",
        level: 90,
        icon: VscCode,
      },
      {
        name: "Figma",
        description: "UI design and visual references",
        level: 70,
        icon: SiFigma,
      },
      {
        name: "Vercel / Netlify",
        description: "Web application deployment and hosting",
        level: 73,
        icon: SiVercel,
        secondIcon: SiNetlify,
      },
    ],
  },
];

function SkillRow({ skill }: { skill: Skill }) {
  const SkillIcon = skill.icon;
  const SecondIcon = skill.secondIcon;

  return (
    <div className="border-b border-[var(--border)]/70 py-3 last:border-0 sm:py-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center gap-0.5 rounded-lg bg-[var(--secondary)] text-[var(--primary)]">
            <SkillIcon size={16} />

            {SecondIcon && <SecondIcon size={16} />}
          </div>

          <h4 className="min-w-0 break-words text-sm font-semibold leading-5 text-[var(--foreground)]">
            {skill.name}
          </h4>
        </div>

        <span className="shrink-0 text-xs font-bold text-[var(--primary)]">
          {skill.level}%
        </span>
      </div>

      <div className="ml-10">
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--secondary)]">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--primary)] to-cyan-400"
          />
        </div>

        <p className="mt-1.5 text-[11px] leading-4 text-[var(--muted)] sm:text-xs">
          {skill.description}
        </p>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24 lg:px-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[var(--primary)]/5 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 md:mb-12"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/25 bg-[var(--primary)]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[var(--primary)] sm:px-4">
            <Sparkles size={14} />
            Technical Profile
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
            Technical Skills &{" "}
            <span className="text-[var(--primary)]">Expertise</span>
          </h2>
        </motion.div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2">
          {categories.map((category, index) => {
            const CategoryIcon = category.icon;

            return (
              <motion.article
                key={category.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.1,
                }}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-xl shadow-black/5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/40 sm:rounded-3xl sm:p-6"
              >
                {/* Card Decoration */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--primary)]/5 blur-3xl" />

                {/* Header */}
                <div className="relative mb-3 shrink-0 border-b border-[var(--border)] pb-3">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--primary)]">
                      <CategoryIcon size={21} />
                    </div>

                    <span className="text-xs font-bold tracking-[0.2em] text-[var(--muted)]/60">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="mb-1.5 text-lg font-bold leading-snug text-[var(--foreground)] sm:text-xl">
                    {category.title}
                  </h3>

                  <p className="text-xs font-semibold leading-5 text-[var(--primary)] sm:text-sm">
                    {category.subtitle}
                  </p>
                </div>

                {/* Skills List */}
                <div className="relative flex flex-1 flex-col">
                  {category.skills.map((skill) => (
                    <SkillRow key={skill.name} skill={skill} />
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Learning Focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mt-6 overflow-hidden rounded-2xl border border-[var(--primary)]/25 bg-[var(--surface)] p-5 sm:mt-7 sm:rounded-3xl sm:p-6"
        >
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <Lightbulb size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--primary)] sm:text-xs">
                Current Learning Focus
              </span>

              <h3 className="mb-1.5 text-lg font-bold leading-snug text-[var(--foreground)] sm:text-xl">
                Growing Towards Full-Stack Development
              </h3>

              <p className="max-w-3xl text-xs leading-5 text-[var(--muted)] sm:text-sm">
                Currently strengthening my backend development knowledge
                through server-side programming, database integration,
                authentication, and practical project development.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--primary)]/20 bg-[var(--primary)]/10 px-3 py-1.5 text-xs font-medium text-[var(--primary)] sm:self-center">
              <CheckCircle2 size={14} />
              In Progress
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}