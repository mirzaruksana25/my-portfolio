"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  BookOpen,
  MapPin,
  CalendarDays,
  Award,
  ArrowUpRight,
} from "lucide-react";

const educationData = [
  {
    level: "01",
    degree: "Bachelor of Science in Engineering",
    subject: "Computer Science & Engineering",
    institution: "Metropolitan University",
    location: "Bateshwar, Sylhet, Bangladesh",
    duration: "2024 – Present",
    status: "Currently Studying",
    description:
      "Currently pursuing a Bachelor's degree in Computer Science & Engineering. My university studies are helping me strengthen my understanding of programming, data structures, algorithms, databases, and software development while building a foundation for my future in technology.",
    icon: GraduationCap,
    current: true,
  },
  {
    level: "02",
    degree: "Higher Secondary Certificate",
    subject: "HSC",
    institution: "Scholarshome Majortilla College",
    location: "Sylhet, Bangladesh",
    duration: "2022",
    result: "4.83",
    resultLabel: "GPA out of 5.00",
    status: "Completed",
    description:
      "Completed my Higher Secondary Certificate in 2022 with a GPA of 4.83 out of 5.00. This stage of my education provided an important academic foundation and prepared me for further studies.",
    icon: BookOpen,
    current: false,
  },
  {
    level: "03",
    degree: "Secondary School Certificate",
    subject: "SSC",
    institution: "Syed Aziz Habib High School",
    location: "Banglabazar, Habiganj, Bangladesh",
    duration: "2020",
    result: "4.59",
    resultLabel: "GPA out of 5.00",
    status: "Completed",
    description:
      "Completed my Secondary School Certificate in 2020, achieving a GPA of 4.59 out of 5.00. This was an important part of my academic journey and the starting point of my higher education.",
    icon: School,
    current: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[var(--background)] py-16 transition-colors duration-300 sm:py-20 md:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--primary)", opacity: 0.07 }}
      />

      <div
        className="pointer-events-none absolute -bottom-20 right-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--gold)", opacity: 0.07 }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 md:mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-3 md:mb-5 md:justify-start">
            <span
              className="h-px w-8 sm:w-10"
              style={{ backgroundColor: "var(--primary)" }}
            />

            <span
              className="text-xs font-bold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.2em]"
              style={{ color: "var(--primary)" }}
            >
              Academic Journey
            </span>
          </div>

          <div className="text-center md:text-left">
            <h2
              className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl"
              style={{ color: "var(--foreground)" }}
            >
              Learning Today,
              <span
                className="mt-2 block"
                style={{ color: "var(--primary)" }}
              >
                Building Tomorrow.
              </span>
            </h2>

            <p
              className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:mt-5 sm:text-base sm:leading-8 md:mx-0"
              style={{ color: "var(--muted)" }}
            >
              Each stage of my education has contributed to my academic growth
              and shaped my interest in technology. From building foundational
              knowledge to studying computer science, my journey continues
              through learning and exploration.
            </p>
          </div>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative mx-auto max-w-5xl">
          {/* Timeline Line */}
          <div
            className="absolute bottom-12 left-[27px] top-10 hidden w-px md:block"
            style={{
              background:
                "linear-gradient(to bottom, var(--primary), var(--border), transparent)",
            }}
          />

          <div className="space-y-6 sm:space-y-8">
            {educationData.map((education, index) => {
              const Icon = education.icon;

              return (
                <motion.div
                  key={education.level}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="relative min-w-0 md:pl-20"
                >
                  {/* Timeline Marker */}
                  <div
                    className="absolute left-0 top-8 z-10 hidden h-14 w-14 items-center justify-center rounded-2xl border shadow-lg md:flex"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                      color: "var(--primary)",
                      boxShadow: "0 8px 25px var(--shadow)",
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  {/* Education Card */}
                  <div
                    className="group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-6 md:p-8"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                      boxShadow: "0 8px 30px var(--shadow)",
                    }}
                  >
                    {/* Top Accent */}
                    <div
                      className="absolute left-0 top-0 h-1 w-full opacity-90"
                      style={{
                        background:
                          "linear-gradient(to right, var(--primary), var(--gold))",
                      }}
                    />

                    <div className="flex min-w-0 flex-col gap-5 sm:gap-6 lg:flex-row lg:items-start lg:justify-between">
                      {/* Main Information */}
                      <div className="min-w-0 flex-1">
                        {/* Number and Status */}
                        <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5">
                          <span
                            className="text-sm font-extrabold tracking-widest"
                            style={{ color: "var(--primary)" }}
                          >
                            {education.level}
                          </span>

                          <span
                            className="h-1 w-1 rounded-full"
                            style={{ backgroundColor: "var(--muted)" }}
                          />

                          <span
                            className="rounded-full px-3 py-1 text-xs font-semibold"
                            style={{
                              backgroundColor: education.current
                                ? "rgba(101, 195, 176, 0.14)"
                                : "var(--secondary)",
                              color: education.current
                                ? "var(--primary)"
                                : "var(--muted)",
                            }}
                          >
                            {education.status}
                          </span>
                        </div>

                        {/* Degree */}
                        <h3
                          className="text-lg font-bold leading-snug transition-colors sm:text-xl md:text-2xl"
                          style={{ color: "var(--foreground)" }}
                        >
                          {education.degree}
                        </h3>

                        <p
                          className="mt-1 text-sm font-semibold sm:text-base"
                          style={{ color: "var(--primary)" }}
                        >
                          {education.subject}
                        </p>

                        {/* Institution */}
                        <div className="mt-4 flex min-w-0 items-start gap-3 sm:mt-5">
                          <div
                            className="mt-0.5 shrink-0 rounded-lg p-2"
                            style={{
                              backgroundColor: "var(--secondary)",
                              color: "var(--primary)",
                            }}
                          >
                            <Icon size={18} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p
                              className="break-words text-sm font-semibold sm:text-base"
                              style={{ color: "var(--foreground)" }}
                            >
                              {education.institution}
                            </p>

                            <div
                              className="mt-2 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-5"
                              style={{ color: "var(--muted)" }}
                            >
                              <span className="flex min-w-0 items-start gap-1.5">
                                <MapPin
                                  size={14}
                                  className="mt-1 shrink-0"
                                />
                                <span className="break-words">
                                  {education.location}
                                </span>
                              </span>

                              <span className="flex items-center gap-1.5">
                                <CalendarDays
                                  size={14}
                                  className="shrink-0"
                                />
                                {education.duration}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p
                          className="mt-5 max-w-2xl text-sm leading-7 sm:mt-6"
                          style={{ color: "var(--muted)" }}
                        >
                          {education.description}
                        </p>
                      </div>

                      {/* Result */}
                      {education.result && (
                        <div
                          className="flex w-full items-center gap-3 rounded-2xl border p-3.5 sm:p-4 lg:w-auto lg:min-w-[135px] lg:flex-col lg:justify-center"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--secondary)",
                          }}
                        >
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: "var(--surface)",
                              color: "var(--gold)",
                            }}
                          >
                            <Award size={22} />
                          </div>

                          <div className="lg:text-center">
                            <p
                              className="text-2xl font-extrabold"
                              style={{ color: "var(--gold)" }}
                            >
                              {education.result}
                            </p>

                            <p
                              className="mt-1 text-xs"
                              style={{ color: "var(--muted)" }}
                            >
                              {education.resultLabel}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Label */}
                    <div
                      className="mt-5 flex items-center justify-between border-t pt-4 sm:mt-6"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span
                        className="text-[10px] font-medium uppercase tracking-wider sm:text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        Academic Milestone
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        style={{ color: "var(--primary)" }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}