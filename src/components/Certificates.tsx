"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  CalendarDays,
  GraduationCap,
  X,
  ZoomIn,
} from "lucide-react";

interface Certificate {
  title: string;
  organization: string;
  date: string;
  category: string;
  image: string;
  description: string;
}

const certificates: Certificate[] = [
  {
    title: "LURS 3rd Student Research Conference 2026",
    organization: "Leading University Research Society (LURS)",
    date: "August 01, 2026",
    category: "Research & Conference",
    image: "/assets/certificates/certificate1.jpeg",
    description:
      'Received a Certificate of Participation for attending the LURS 3rd Student Research Conference 2026, themed "Turning Ideas into Sustainable Solutions for a Better Tomorrow".',
  },
  {
    title: "Assistant Publicity Director – Eye & Dental Camp",
    organization: "Metropolitan University Social Services Club (MUSSC)",
    date: "September 16, 2026",
    category: "Leadership & Volunteering",
    image: "/assets/certificates/certificate2.jpeg",
    description:
      "Received a Certificate of Appreciation in recognition of my contribution and dedicated service as Assistant Publicity Director at the Eye & Dental Camp organized by Metropolitan University Social Services Club.",
  },
  {
    title: "How to Make a CV Good to Great!",
    organization:
      "Department of Business Administration, Metropolitan University",
    date: "Date not specified",
    category: "Workshop & Professional Development",
    image: "/assets/certificates/certificate3.jpeg",
    description:
      'Received a Certificate of Participation for attending the workshop "How to Make a CV Good to Great!", organized by the Department of Business Administration, Metropolitan University, Sylhet.',
  },
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <>
      <section
        id="certificates"
        className="relative overflow-hidden px-5 py-16 md:px-10 md:py-20"
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        {/* Background Decorations */}
        <div
          className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--primary)", opacity: 0.08 }}
        />

        <div
          className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--gold)", opacity: 0.08 }}
        />

        <div className="relative mx-auto max-w-7xl">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <div
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--secondary)",
                color: "var(--primary)",
              }}
            >
              <Award size={17} />
              My Achievements
            </div>

            <h2 className="text-3xl font-bold md:text-4xl">
              Certificates &{" "}
              <span style={{ color: "var(--primary)" }}>
                Achievements
              </span>
            </h2>

            <p
              className="mx-auto mt-4 max-w-2xl"
              style={{ color: "var(--muted)" }}
            >
              A reflection of my learning journey through academic events,
              professional development workshops, and extracurricular
              involvement.
            </p>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-xl"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "0 4px 15px var(--shadow)",
                }}
              >
                {/* Certificate Image */}
                <div
                  onClick={() => setSelectedImage(certificate.image)}
                  className="relative flex h-52 cursor-zoom-in items-center justify-center overflow-hidden p-4"
                  style={{ backgroundColor: "var(--secondary)" }}
                >
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Zoom Overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/35">
                    <div
                      className="scale-75 rounded-full p-3 opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                      style={{
                        backgroundColor: "var(--surface)",
                        color: "var(--primary)",
                      }}
                    >
                      <ZoomIn size={25} />
                    </div>
                  </div>

                  {/* Category */}
                  <span
                    className="pointer-events-none absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-md"
                    style={{
                      backgroundColor: "var(--primary)",
                      color: "#ffffff",
                    }}
                  >
                    {certificate.category}
                  </span>
                </div>

                {/* Certificate Information */}
                <div className="p-6">
                  <div
                    className="mb-3 flex items-center gap-2 text-sm"
                    style={{ color: "var(--primary)" }}
                  >
                    <GraduationCap size={17} />
                    <span>{certificate.organization}</span>
                  </div>

                  <h3 className="mb-3 text-lg font-bold">
                    {certificate.title}
                  </h3>

                  <div
                    className="mb-4 flex items-center gap-2 text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    <CalendarDays size={16} />
                    <span>{certificate.date}</span>
                  </div>

                  <p
                    className="mb-6 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {certificate.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedImage(certificate.image)}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-80"
                    style={{
                      backgroundColor: "var(--secondary)",
                      color: "var(--primary)",
                    }}
                  >
                    View Certificate
                    <ZoomIn size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Text */}
          <p
            className="mt-12 text-center text-sm"
            style={{ color: "var(--muted)" }}
          >
            Committed to continuous learning, meaningful contributions, and
            professional growth.
          </p>
        </div>
      </section>

      {/* Full-Screen Certificate Preview */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25"
          >
            <X size={28} />
          </button>

          <motion.div
            key={selectedImage}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[90vh] w-[95vw]"
          >
            <Image
              src={selectedImage}
              alt="Certificate preview"
              fill
              sizes="95vw"
              className="rounded-lg object-contain shadow-2xl"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}