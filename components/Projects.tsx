"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
}

const projects: Project[] = [
  {
    title: "Kinetic Typography",
    description:
      "An interactive web experience using WebGL and custom shaders to create real-time kinetic typography responsive to audio input.",
    tags: ["WebGL", "GLSL", "Three.js"],
  },
  {
    title: "Brand Ecosystem",
    description:
      "Complete digital brand identity system with a generative design tool, pattern library, and interactive style guide.",
    tags: ["React", "SVG", "Design Systems"],
  },
  {
    title: "Data Canvas",
    description:
      "Real-time data visualization dashboard rendering millions of data points through GPU-accelerated canvas rendering.",
    tags: ["Canvas API", "D3.js", "WebSockets"],
  },
  {
    title: "Spatial Interface",
    description:
      "Experimental spatial UI for navigating 3D content using hand tracking and depth sensing via WebXR.",
    tags: ["WebXR", "Three.js", "TensorFlow.js"],
  },
  {
    title: "Motion Studio",
    description:
      "A collaborative motion design tool with timeline-based editing, easing curves, and real-time preview.",
    tags: ["Framer Motion", "Canvas", "TypeScript"],
  },
  {
    title: "Generative Art",
    description:
      "Algorithmic art collection generating unique compositions using noise functions, particle systems, and color theory.",
    tags: ["p5.js", "Algorithms", "NFT"],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseMove={handleMouseMove}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Hover glow effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99, 102, 241, 0.12), transparent 40%)",
        }}
      />

      {/* Card content */}
      <div className="relative p-6 md:p-8">
        {/* Project index */}
        <span className="text-xs font-mono text-white/20 mb-4 block">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="font-display text-xl md:text-2xl font-semibold mb-3 group-hover:text-accent-light transition-colors duration-300">
          {project.title}
        </h3>

        <p className="text-sm md:text-base text-white/50 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full font-mono"
              style={{
                background: "rgba(99, 102, 241, 0.1)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
                color: "rgba(129, 140, 248, 0.8)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow indicator */}
        <div className="absolute top-6 right-6 md:top-8 md:right-8 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-white/60"
          >
            <path
              d="M4 12L12 4M12 4H5M12 4V11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Bottom border gradient on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.5), transparent)",
        }}
      />
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20">
      {/* Section header */}
      <motion.div
        className="max-w-7xl mx-auto mb-16 md:mb-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-xs font-mono text-accent uppercase tracking-[0.3em] mb-4 block">
          Selected Work
        </span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
          Projects
        </h2>
        <div
          className="mt-6 w-20 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(99, 102, 241, 0.8), transparent)",
          }}
        />
      </motion.div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
