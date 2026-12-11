"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ExternalLink,
  ShoppingBasket,
  Layers3,
  Dumbbell,
  Server,
  HeartHandshake,
  Code2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { projects } from "@/data/projects";

const projectIcons = [
  ShoppingBasket,
  Layers3,
  Dumbbell,
  Server,
  HeartHandshake,
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-16 transition-colors duration-300 sm:px-8 md:py-20 lg:px-12"
      style={{ backgroundColor: "var(--background)" }}
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full blur-[130px]"
        style={{
          backgroundColor: "var(--primary)",
          opacity: 0.06,
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-11 max-w-3xl text-center md:mb-14"
        >
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.18em]"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--primary)",
            }}
          >
            <Code2 size={14} />
            Selected Projects
          </div>

          <h2
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl"
            style={{ color: "var(--foreground)" }}
          >
            Featured{" "}
            <span style={{ color: "var(--primary)" }}>Projects</span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            A collection of projects showcasing my practical experience,
            technical skills, and continuous learning through software
            development.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span
              className="text-2xl font-bold"
              style={{ color: "var(--primary)" }}
            >
              {String(projects.length).padStart(2, "0")}
            </span>

            <span
              className="h-5 w-px"
              style={{ backgroundColor: "var(--border)" }}
            />

            <span
              className="text-sm font-medium"
              style={{ color: "var(--muted)" }}
            >
              Projects &nbsp; / &nbsp; Web Development
            </span>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {projects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.08,
                }}
                whileHover={{ y: -5 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "0 6px 25px var(--shadow)",
                }}
              >
                {/* Project Image */}
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} details`}
                  className="block"
                >
                  <div
                    className="relative aspect-[16/9] overflow-hidden"
                    style={{ backgroundColor: "var(--secondary)" }}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        priority={index === 0}
                      />
                    ) : (
                      <>
                        <div
                          className="absolute inset-0 opacity-30"
                          style={{
                            backgroundImage:
                              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                            backgroundSize: "32px 32px",
                          }}
                        />

                        <div className="absolute inset-0 flex items-center justify-center">
                          <div
                            className="flex h-20 w-20 items-center justify-center rounded-2xl border"
                            style={{
                              backgroundColor: "var(--surface)",
                              borderColor: "var(--border)",
                              color: "var(--primary)",
                            }}
                          >
                            <Icon size={38} strokeWidth={1.4} />
                          </div>
                        </div>
                      </>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

                    {/* Project Number */}
                    <span className="absolute left-4 top-4 rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Status */}
                    <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      {project.status}
                    </span>

                    {/* Hover Icon */}
                    <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight size={19} />
                    </div>
                  </div>
                </Link>

                {/* Project Information */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Category */}
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: "var(--primary)" }}
                  >
                    {project.category}
                  </span>

                  {/* Title */}
                  <Link href={`/projects/${project.slug}`}>
                    <h3
                      className="mt-2 text-xl font-bold leading-snug transition-colors duration-300 hover:text-[var(--primary)] sm:text-2xl"
                      style={{ color: "var(--foreground)" }}
                    >
                      {project.title}
                    </h3>
                  </Link>

                  {/* Subtitle */}
                  <p
                    className="mt-1 text-sm font-medium leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p
                    className="mt-3 line-clamp-3 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border px-2.5 py-1.5 text-[11px] font-medium"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--secondary)",
                          color: "var(--muted)",
                        }}
                      >
                        {technology}
                      </span>
                    ))}

                    {project.technologies.length > 4 && (
                      <span
                        className="rounded-md border px-2.5 py-1.5 text-[11px] font-semibold"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--secondary)",
                          color: "var(--primary)",
                        }}
                      >
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Project Actions */}
                  <div
                    className="mt-auto mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        backgroundColor: "var(--primary)",
                        color: "var(--background)",
                      }}
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--secondary)",
                            color: "var(--foreground)",
                          }}
                        >
                          Live Demo
                          <ExternalLink size={15} />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 hover:-translate-y-0.5"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--secondary)",
                          color: "var(--foreground)",
                        }}
                      >
                        <FaGithub size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border px-5 py-6 sm:flex-row sm:px-7"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--secondary)",
                color: "var(--primary)",
              }}
            >
              <Code2 size={20} />
            </div>

            <div>
              <h3
                className="text-sm font-bold"
                style={{ color: "var(--foreground)" }}
              >
                Always Learning. Always Building.
              </h3>

              <p
                className="mt-1 text-xs"
                style={{ color: "var(--muted)" }}
              >
                Growing through hands-on development.
              </p>
            </div>
          </div>

          <Link
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-bold transition-all hover:gap-3"
            style={{ color: "var(--primary)" }}
          >
            Let&apos;s Connect
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}