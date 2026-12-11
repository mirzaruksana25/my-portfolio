"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  MessageCircle,
  Send,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Me",
    value: "mirzasadiaalam@gmail.com",
    href: "mailto:mirzasadiaalam@gmail.com",
  },
  {
    icon: Phone,
    title: "Call Me",
    value: "01887891788",
    href: "tel:+8801887891788",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "01887891788",
    href: "https://wa.me/8801887891788",
  },
  {
    icon: FaGithub,
    title: "GitHub",
    value: "github.com/mirzaruksana25",
    href: "https://github.com/mirzaruksana25",
  },
  {
    icon: FaLinkedinIn,
    title: "LinkedIn",
    value: "linkedin.com/in/mirza-roxana-sadia",
    href: "https://www.linkedin.com/in/mirza-roxana-sadia/",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailSubject = encodeURIComponent(formData.subject);

    const emailBody = encodeURIComponent(
      `Hello Mirza Roxana Sadia,\n\n${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );

    window.location.href = `mailto:mirzasadiaalam@gmail.com?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-16 transition-colors duration-300 sm:px-6 sm:py-20 md:px-10 md:py-24"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--primary)", opacity: 0.08 }}
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--gold)", opacity: 0.08 }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12 md:mb-14"
        >
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--secondary)",
              color: "var(--primary)",
            }}
          >
            <Mail size={17} />
            Get In Touch
          </div>

          <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
            Let&apos;s Connect{" "}
            <span style={{ color: "var(--primary)" }}>
              & Collaborate
            </span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8"
            style={{ color: "var(--muted)" }}
          >
            Have a project idea, professional opportunity, or simply want to
            discuss something interesting? I&apos;d love to hear from you.
            Feel free to get in touch.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Side - Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <h3 className="mb-3 text-xl font-bold sm:text-2xl">
              Let&apos;s Connect
            </h3>

            <p
              className="mb-6 text-sm leading-7 sm:mb-8 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              I&apos;m always open to meaningful conversations, development
              opportunities, collaborations, and exchanging ideas. Feel free
              to reach out through any of the contact options below.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                const isExternal = [
                  "WhatsApp",
                  "GitHub",
                  "LinkedIn",
                ].includes(item.title);

                return (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ x: 6 }}
                    className="group flex min-w-0 items-center gap-3 rounded-2xl border p-3.5 shadow-sm transition hover:shadow-lg sm:gap-5 sm:p-5"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14"
                      style={{
                        backgroundColor: "var(--secondary)",
                        color: "var(--primary)",
                      }}
                    >
                      <Icon size={22} className="sm:hidden" />
                      <Icon size={25} className="hidden sm:block" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold sm:text-base">
                        {item.title}
                      </h4>

                      <p
                        className="mt-1 break-all text-xs leading-5 sm:text-sm"
                        style={{ color: "var(--muted)" }}
                      >
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-5 sm:w-5"
                      style={{ color: "var(--primary)" }}
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Location */}
            <div
              className="mt-6 flex items-center gap-3 text-sm sm:mt-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              <MapPin
                size={20}
                className="shrink-0"
                style={{ color: "var(--gold)" }}
              />
              <span>Sylhet, Bangladesh</span>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0 rounded-2xl border p-4 shadow-lg sm:rounded-3xl sm:p-6 md:p-8"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
              boxShadow: "0 8px 30px var(--shadow)",
            }}
          >
            <h3 className="mb-2 text-xl font-bold sm:text-2xl">
              Send Me a Message
            </h3>

            <p
              className="mb-6 text-xs leading-6 sm:mb-7 sm:text-sm"
              style={{ color: "var(--muted)" }}
            >
              Have something to share? Fill out the form and I&apos;ll be
              happy to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full min-w-0 rounded-xl border px-3.5 py-3 text-sm outline-none transition placeholder:opacity-60 focus:ring-2 sm:px-4 sm:py-3.5"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--foreground)",
                    borderColor: "var(--border)",
                    outlineColor: "var(--primary)",
                    colorScheme: "inherit",
                  }}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full min-w-0 rounded-xl border px-3.5 py-3 text-sm outline-none transition placeholder:opacity-60 focus:ring-2 sm:px-4 sm:py-3.5"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--foreground)",
                    borderColor: "var(--border)",
                    outlineColor: "var(--primary)",
                  }}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  required
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full min-w-0 rounded-xl border px-3.5 py-3 text-sm outline-none transition placeholder:opacity-60 focus:ring-2 sm:px-4 sm:py-3.5"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--foreground)",
                    borderColor: "var(--border)",
                    outlineColor: "var(--primary)",
                  }}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full min-w-0 resize-none rounded-xl border px-3.5 py-3 text-sm outline-none transition placeholder:opacity-60 focus:ring-2 sm:px-4 sm:py-3.5"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--foreground)",
                    borderColor: "var(--border)",
                    outlineColor: "var(--primary)",
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:opacity-90 sm:py-4 sm:text-base"
                style={{
                  backgroundColor: "var(--primary-dark)",
                  boxShadow: "0 8px 20px var(--shadow)",
                }}
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}