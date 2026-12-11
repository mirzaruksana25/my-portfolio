import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer
      className="border-t px-4 py-7 sm:px-6 sm:py-8 md:px-10 lg:px-16"
      style={{
        backgroundColor: "var(--background)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 sm:gap-5">
        {/* Name */}
        <h2 className="text-center text-lg font-bold sm:text-xl">
          Mirza Roxana Sadia
          <span style={{ color: "var(--gold)" }}>.</span>
        </h2>

        {/* Social Links */}
        <div className="flex items-center gap-5 sm:gap-6">
          <a
            href="https://github.com/mirzaruksana25"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:opacity-70"
            style={{ color: "var(--muted)" }}
          >
            <FaGithub className="h-5 w-5 sm:h-[21px] sm:w-[21px]" />
          </a>

          <a
            href="https://www.linkedin.com/in/mirza-roxana-sadia/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:opacity-70"
            style={{ color: "var(--muted)" }}
          >
            <FaLinkedinIn className="h-5 w-5 sm:h-[21px] sm:w-[21px]" />
          </a>

          <a
            href="mailto:mirzasadiaalam@gmail.com"
            aria-label="Email"
            className="transition-colors hover:opacity-70"
            style={{ color: "var(--muted)" }}
          >
            <Mail className="h-5 w-5 sm:h-[21px] sm:w-[21px]" />
          </a>
        </div>

        {/* Copyright */}
        <p
          className="text-center text-[11px] leading-relaxed sm:text-xs"
          style={{ color: "var(--muted)" }}
        >
          © {currentYear} Mirza Roxana Sadia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}