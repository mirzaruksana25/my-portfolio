"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Server,
  Palette,
  BookOpen,
  Sparkles,
  Laptop,
  Heart,
} from "lucide-react";

const overviewItems = [
  {
    icon: GraduationCap,
    title: "Academic Background",
    subtitle: "B.Sc. in Computer Science & Engineering",
    description: "Metropolitan University, Sylhet",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    subtitle: "Primary Area of Interest",
    description: "React, Next.js, TypeScript & modern web technologies",
  },
  {
    icon: Server,
    title: "Backend Learning",
    subtitle: "Expanding Technical Knowledge",
    description: "Exploring server-side development, APIs & databases",
  },
  {
    icon: Palette,
    title: "Creative Interests",
    subtitle: "Beyond Technology",
    description: "Cake baking & poetry recitation",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-24 lg:px-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[var(--primary)]/5 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[var(--accent)]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)] sm:text-sm sm:tracking-[0.2em]">
            <Sparkles size={16} />
            About Me
          </span>

          <h2 className="max-w-3xl text-3xl font-bold leading-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
            Driven by Technology,
            <span className="text-[var(--primary)]">
              {" "}Inspired by Creativity.
            </span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-xl shadow-black/5 sm:rounded-3xl sm:p-7 md:p-8 lg:p-10"
          >
            <div className="mb-6 sm:mb-7">
              <span className="mb-3 block text-sm font-medium text-[var(--muted)]">
                Hello, I&apos;m
              </span>

              <h3 className="mb-3 text-2xl font-bold leading-tight text-[var(--foreground)] sm:text-3xl">
                Mirza Roxana Sadia
              </h3>

              <p className="text-sm font-semibold text-[var(--primary)] sm:text-base">
                Computer Science & Engineering Student
              </p>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[var(--muted)] sm:space-y-5 sm:text-base">
              <p>
                I am pursuing my Bachelor&apos;s degree in Computer Science
                and Engineering at{" "}
                <span className="font-semibold text-[var(--foreground)]">
                  Metropolitan University, Sylhet.
                </span>{" "}
                I have a strong interest in frontend development and modern
                web technologies.
              </p>

              <p>
                I enjoy creating responsive, intuitive, and user-friendly
                web applications. Alongside strengthening my frontend
                development skills, I am exploring backend technologies
                and gradually growing towards full-stack development
                through practical projects.
              </p>

              <p>
                I value continuous learning, creativity, and practical
                experience. Beyond technology, I enjoy cake baking and
                poetry recitation—interests that allow me to express
                my creative side.
              </p>
            </div>

            {/* Closing Highlight */}
            <div className="mt-8 border-t border-[var(--border)] pt-5 sm:mt-auto sm:pt-6">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Heart size={18} />
                </div>

                <p className="text-sm font-semibold leading-6 text-[var(--primary)]">
                  Learning with curiosity. Building with creativity.
                  Growing with every experience.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Professional Overview */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-xl shadow-black/5 sm:rounded-3xl sm:p-7 md:p-8"
          >
            <div className="mb-6 flex items-center gap-3 border-b border-[var(--border)] pb-5 sm:mb-7 sm:gap-4 sm:pb-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] sm:h-12 sm:w-12">
                <Laptop size={24} />
              </div>

              <div className="min-w-0">
                <h3 className="text-lg font-bold leading-tight text-[var(--foreground)] sm:text-xl md:text-2xl">
                  Professional Overview
                </h3>

                <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                  Academic & Personal Profile
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col">
              {overviewItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.1,
                    }}
                    className="flex gap-3 border-b border-[var(--border)] py-4 first:pt-0 last:border-b-0 last:pb-0 sm:gap-4 sm:py-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--secondary)] text-[var(--primary)]">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="mb-1 text-sm font-bold text-[var(--foreground)] sm:text-base">
                        {item.title}
                      </h4>

                      <p className="mb-1 break-words text-sm font-medium leading-6 text-[var(--primary)]">
                        {item.subtitle}
                      </p>

                      <p className="break-words text-sm leading-6 text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Note */}
            <div className="mt-6 flex items-start gap-2 border-t border-[var(--border)] pt-5 text-xs leading-6 text-[var(--muted)] sm:mt-7 sm:text-sm">
              <BookOpen
                size={17}
                className="mt-0.5 shrink-0 text-[var(--primary)]"
              />

              <span>
                Always learning and exploring new possibilities.
              </span>
            </div>
          </motion.div>
        </div>

        {/* Contact Link */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-7 flex justify-center sm:mt-8"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-5 py-2.5 text-sm font-semibold text-[var(--primary)] transition-all duration-300 hover:bg-[var(--primary)] hover:text-[var(--background)] sm:px-6 sm:py-3"
          >
            Let&apos;s Connect

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}