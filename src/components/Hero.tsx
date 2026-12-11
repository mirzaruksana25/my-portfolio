"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  GraduationCap,
  Code2,
  BookOpen,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const nameFirstLine = "Mirza Ruksana";
const nameSecondLine = "Sadia";

const letterVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-14 pt-28 transition-colors duration-300 sm:px-6 sm:pb-20 sm:pt-32 md:px-10 lg:px-12 lg:pt-36"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute right-0 top-32 h-60 w-60 rounded-full blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]"
        style={{
          backgroundColor: "var(--primary)",
          opacity: 0.08,
        }}
      />

      <div className="container relative mx-auto">
        <div className="grid items-center gap-12 md:gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="min-w-0 w-full"
          >
            {/* Welcome Text */}
            <p
              className="mb-5 inline-flex items-center gap-3 text-xs font-medium tracking-wide sm:mb-7 sm:text-sm"
              style={{ color: "var(--primary)" }}
            >
              <span
                className="h-px w-6 sm:w-8"
                style={{ backgroundColor: "var(--primary)" }}
              />
              Welcome to My World
            </p>

            {/* Greeting */}
            <p
              className="mb-3 text-sm font-medium sm:text-base md:text-lg"
              style={{ color: "var(--muted)" }}
            >
              Hello, I&apos;m
            </p>

            {/* Animated Name */}
            <motion.h1
              aria-label="Mirza Ruksana Sadia"
              className="max-w-full text-[clamp(2.25rem,7.5vw,4.875rem)] font-semibold leading-[1.15] tracking-tight"
              style={{ color: "var(--foreground)" }}
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.055,
                  },
                },
              }}
            >
              <span className="block whitespace-nowrap" aria-hidden="true">
                {nameFirstLine.split("").map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    variants={letterVariants}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </span>

              <span
                className="mt-1 block"
                style={{ color: "var(--primary)" }}
                aria-hidden="true"
              >
                {nameSecondLine.split("").map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    variants={letterVariants}
                    transition={{
                      duration: 0.35,
                      ease: "easeOut",
                      delay: 0.65,
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}

                <motion.span
                  className="inline-block"
                  style={{ color: "var(--gold)" }}
                  variants={letterVariants}
                  transition={{ duration: 0.35, delay: 0.65 }}
                >
                  .
                </motion.span>
              </span>
            </motion.h1>

            {/* Professional Role Structure */}
            <div className="mt-6 sm:mt-8">
              <div
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 sm:px-5 sm:py-3"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--background)",
                }}
              >
                <Code2 size={18} />

                <span className="text-sm font-semibold sm:text-base">
                  Frontend Developer
                </span>
              </div>

              <div
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs sm:mt-5 sm:gap-x-6 sm:text-sm"
                style={{ color: "var(--muted)" }}
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen
                    size={16}
                    style={{ color: "var(--primary)" }}
                  />
                  CSE Student
                </span>

                <span
                  className="hidden h-4 w-px sm:block"
                  style={{ backgroundColor: "var(--border)" }}
                />

                <span className="inline-flex items-center gap-2">
                  <Code2
                    size={16}
                    style={{ color: "var(--primary)" }}
                  />
                  Exploring Backend Development
                </span>
              </div>
            </div>

            {/* Introduction */}
            <p
              className="mt-6 max-w-xl text-sm leading-7 sm:mt-8 sm:text-base sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              I&apos;m a Computer Science and Engineering student who enjoys
              turning ideas into practical, user-friendly web experiences.
              Through hands-on projects, I focus on building responsive
              applications, exploring new technologies, and developing the
              skills to create solutions that are both functional and
              meaningful.
            </p>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:opacity-90 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--background)",
                  boxShadow: "0 8px 24px var(--shadow)",
                }}
              >
                View My Projects

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 sm:gap-3 sm:px-7 sm:py-4 sm:text-sm"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                  backgroundColor: "var(--surface)",
                }}
              >
                Get in Touch
                <Mail size={17} />
              </a>
            </div>

            {/* Social Links */}
            <div
              className="mt-9 flex flex-wrap items-center gap-5 border-t pt-6 sm:mt-12 sm:gap-6 sm:pt-7"
              style={{ borderColor: "var(--border)" }}
            >
              <span
                className="text-[10px] font-medium uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.18em]"
                style={{ color: "var(--muted)" }}
              >
                Find me on
              </span>

              <a
                href="https://github.com/mirzaruksana25"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition-all duration-300 hover:-translate-y-1"
                style={{ color: "var(--muted)" }}
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/mirza-roxana-sadia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-all duration-300 hover:-translate-y-1"
                style={{ color: "var(--muted)" }}
              >
                <FaLinkedinIn size={20} />
              </a>

              <a
                href="mailto:mirzasadiaalam@gmail.com"
                aria-label="Email"
                className="transition-all duration-300 hover:-translate-y-1"
                style={{ color: "var(--muted)" }}
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] md:max-w-[390px] lg:ml-auto"
          >
            <div
              className="absolute -inset-2 rounded-[1.7rem] border sm:-inset-3 sm:rounded-[2rem]"
              style={{
                borderColor: "var(--primary)",
                opacity: 0.45,
              }}
            />

            <div
              className="relative rounded-[1.4rem] border p-2.5 shadow-2xl sm:rounded-[1.6rem] sm:p-3"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                boxShadow: "0 24px 65px var(--shadow)",
              }}
            >
              {/* Profile Image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem] sm:rounded-[1.2rem]">
                <Image
                  src="/assets/Picture/profile.jpg"
                  alt="Mirza Ruksana Sadia"
                  fill
                  priority
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 70vw, 390px"
                  className="object-cover object-center"
                />
              </div>

              {/* Academic Information */}
              <div className="flex items-center gap-3 px-2 pb-2 pt-4 sm:px-3 sm:pt-5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--primary)",
                  }}
                >
                  <GraduationCap size={22} />
                </div>

                <div className="min-w-0">
                  <p
                    className="text-xs font-semibold leading-5 sm:text-sm"
                    style={{ color: "var(--foreground)" }}
                  >
                    B.Sc. Engineering in CSE
                  </p>

                  <p
                    className="mt-1 text-[11px] leading-4 sm:text-xs"
                    style={{ color: "var(--muted)" }}
                  >
                    Metropolitan University, Sylhet
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}