"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface OverlaySection {
  text: string;
  subtext?: string;
  align: "center" | "left" | "right";
  rangeStart: number;
  rangeEnd: number;
}

const sections: OverlaySection[] = [
  {
    text: "Your Name.",
    subtext: "Creative Developer",
    align: "center",
    rangeStart: 0,
    rangeEnd: 0.2,
  },
  {
    text: "I build digital",
    subtext: "experiences.",
    align: "left",
    rangeStart: 0.25,
    rangeEnd: 0.45,
  },
  {
    text: "Bridging design",
    subtext: "and engineering.",
    align: "right",
    rangeStart: 0.5,
    rangeEnd: 0.7,
  },
];

function OverlayText({
  section,
  scrollYProgress,
}: {
  section: OverlaySection;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const { text, subtext, align, rangeStart, rangeEnd } = section;

  const midpoint = (rangeStart + rangeEnd) / 2;
  const fadeInEnd = rangeStart + (midpoint - rangeStart) * 0.6;
  const fadeOutStart = midpoint + (rangeEnd - midpoint) * 0.4;

  const opacity = useTransform(
    scrollYProgress,
    [rangeStart, fadeInEnd, fadeOutStart, rangeEnd],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [rangeStart, fadeInEnd, fadeOutStart, rangeEnd],
    [80, 0, 0, -80]
  );

  const alignClasses = {
    center: "items-center justify-center text-center",
    left: "items-start justify-center text-left pl-8 md:pl-20 lg:pl-32",
    right: "items-end justify-center text-right pr-8 md:pr-20 lg:pr-32",
  };

  return (
    <motion.div
      className={`absolute inset-0 flex flex-col ${alignClasses[align]} pointer-events-none z-10`}
      style={{ opacity }}
    >
      <motion.div style={{ y }}>
        <h2
          className="font-display font-bold tracking-tight leading-none"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 7rem)",
            mixBlendMode: "difference",
          }}
        >
          {text}
        </h2>
        {subtext && (
          <p
            className="font-display font-light tracking-wide mt-2 md:mt-4 text-white/70"
            style={{
              fontSize: "clamp(1.2rem, 3.5vw, 3rem)",
              mixBlendMode: "difference",
            }}
          >
            {subtext}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 pointer-events-none"
      style={{ height: "500vh" }}
    >
      <div className="sticky top-0 h-screen w-full">
        {sections.map((section, i) => (
          <OverlayText
            key={i}
            section={section}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  );
}
