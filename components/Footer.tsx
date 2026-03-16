"use client";

import { motion } from "framer-motion";

const socials = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative py-20 md:py-28 px-6 md:px-12 lg:px-20">
      {/* Top border */}
      <div
        className="absolute top-0 left-6 right-6 md:left-12 md:right-12 lg:left-20 lg:right-20 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-accent uppercase tracking-[0.3em] mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Let&apos;s create
            <br />
            <span className="text-white/30">something great.</span>
          </h2>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-3 text-lg md:text-xl text-accent-light hover:text-white transition-colors duration-300 group"
          >
            hello@example.com
            <svg
              width="20"
              height="20"
              viewBox="0 0 16 16"
              fill="none"
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
            >
              <path
                d="M4 12L12 4M12 4H5M12 4V11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-sm text-white/30 font-mono">
            &copy; {new Date().getFullYear()} — Crafted with precision
          </p>

          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/30 hover:text-white transition-colors duration-300 font-mono"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
