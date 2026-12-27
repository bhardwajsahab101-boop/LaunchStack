"use client";

import { motion } from "framer-motion";

type TechItem = {
  name: string;
  role: string;
  description: string;
};

const technologies: TechItem[] = [
  {
    name: "Next.js 16",
    role: "App Router & SSR",
    description: "Server-first rendering, route handlers, metadata APIs, and edge-ready builds.",
  },
  {
    name: "React 19",
    role: "UI Runtime",
    description: "Responsive interactive client islands paired with clean Server Component shells.",
  },
  {
    name: "TypeScript",
    role: "Strict Typing",
    description: "Compile-time contracts across API payloads, database models, and UI props.",
  },
  {
    name: "Tailwind CSS v4",
    role: "Design Tokens",
    description: "Consistent matte-obsidian, gold, and neutral token architecture with zero bloat.",
  },
  {
    name: "PostgreSQL & Supabase",
    role: "Relational Data",
    description: "Row-level security isolation and structured lead/institutional storage.",
  },
  {
    name: "MongoDB & Mongoose",
    role: "Document Store",
    description: "Flexible operational schemas for bookings, trials, and creative production briefs.",
  },
  {
    name: "Three.js & R3F",
    role: "Interactive 3D",
    description: "Hardware-aware WebGL scenes with graceful fallbacks and reduced-motion support.",
  },
  {
    name: "Resend & Vercel",
    role: "Delivery & Infra",
    description: "Reliable transactional notifications and zero-downtime cloud deployments.",
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 sm:py-24 bg-[#09090B] border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-left max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
            Production Stack
          </p>
          <h2
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB] mb-4"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Modern, Battle-Tested Engineering Primitives
          </h2>
          <p className="text-sm sm:text-base text-[#9C968B] leading-relaxed">
            We build on proven, maintainable web technologies with strict TypeScript contracts and server-side security boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="surface-card surface-card-hover rounded-2xl p-5 text-left flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#C9A24D]">
                  {tech.role}
                </span>
                <h3 className="text-base font-semibold text-[#F5F2EB] mt-1.5 mb-2">
                  {tech.name}
                </h3>
                <p className="text-xs text-[#9C968B] leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
