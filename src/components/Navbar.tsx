"use client";

import { useEffect, useState } from "react";
import {
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Lock background scrolling while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navBackground = scrolled
    ? "var(--navbar-bg)"
    : isDark
      ? "rgba(16, 19, 33, 0.82)"
      : "rgba(246, 245, 252, 0.86)";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 backdrop-blur-xl transition-all duration-300 sm:gap-3 sm:px-5 sm:py-3"
        style={{
          backgroundColor: navBackground,
          borderColor: "var(--navbar-border)",
          color: "var(--foreground)",
          boxShadow: "0 12px 40px var(--shadow)",
        }}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Mirza Roxana Sadia - Home"
          className="flex min-w-0 shrink items-center gap-2 sm:gap-3"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xl font-bold transition-colors sm:h-11 sm:w-11 sm:text-2xl"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--background)",
            }}
          >
            S
          </span>

          <span className="flex min-w-0 flex-col">
            <span className="truncate text-[11px] font-bold leading-tight sm:text-sm md:text-base">
              Mirza Roxana Sadia
            </span>

            <span
              className="mt-1 text-[9px] font-medium tracking-[0.18em] sm:text-xs sm:tracking-[0.2em]"
              style={{ color: "var(--muted)" }}
            >
              PORTFOLIO
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                className="whitespace-nowrap rounded-lg px-2 py-2 text-xs font-medium transition-all duration-200 xl:px-2.5 2xl:px-3 2xl:text-sm"
                style={{
                  backgroundColor: isActive
                    ? "var(--primary)"
                    : "transparent",
                  color: isActive
                    ? "var(--background)"
                    : "var(--muted)",
                }}
                onMouseEnter={(event) => {
                  if (!isActive) {
                    event.currentTarget.style.color =
                      "var(--primary)";
                  }
                }}
                onMouseLeave={(event) => {
                  if (!isActive) {
                    event.currentTarget.style.color =
                      "var(--muted)";
                  }
                }}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop Theme Toggle and GitHub */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105"
            style={{
              borderColor: "var(--border)",
              color: "var(--primary)",
              backgroundColor: "var(--surface)",
            }}
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a
            href="https://github.com/mirzaruksana25"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            title="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105"
            style={{
              borderColor: "var(--border)",
              color: "var(--foreground)",
              backgroundColor: "var(--surface)",
            }}
          >
            <FaGithub className="text-xl" />
          </a>
        </div>

        {/* Mobile and Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors hover:opacity-80 sm:h-10 sm:w-10 lg:hidden"
          style={{
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile and Tablet Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mx-auto mt-3 max-w-7xl overflow-y-auto rounded-2xl border p-3 shadow-xl backdrop-blur-xl sm:p-4 lg:hidden"
          style={{
            maxHeight: "calc(100dvh - 100px)",
            backgroundColor: "var(--navbar-bg)",
            borderColor: "var(--navbar-border)",
            color: "var(--foreground)",
            boxShadow: "0 12px 40px var(--shadow)",
          }}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "location" : undefined}
                  className="rounded-lg px-4 py-3 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: isActive
                      ? "var(--primary)"
                      : "transparent",
                    color: isActive
                      ? "var(--background)"
                      : "var(--foreground)",
                  }}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Mobile Actions */}
          <div
            className="mt-3 flex items-center gap-3 border-t pt-3"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              title={`Switch to ${isDark ? "light" : "dark"} mode`}
              className="flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:opacity-80"
              style={{
                borderColor: "var(--border)",
                color: "var(--primary)",
                backgroundColor: "var(--surface)",
              }}
            >
              {isDark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <a
              href="https://github.com/mirzaruksana25"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              title="GitHub"
              onClick={closeMenu}
              className="flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:opacity-80"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground)",
                backgroundColor: "var(--surface)",
              }}
            >
              <FaGithub className="text-xl" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}