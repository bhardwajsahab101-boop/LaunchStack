"use client";

import { motion } from "framer-motion";
import { Search, Compass, Paintbrush, Terminal, ShieldAlert, Rocket, HeartHandshake } from "lucide-react";

type ProcessStep = {
  num: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

const steps: ProcessStep[] = [
  {
    num: "01",
    title: "Discovery",
    description:
      "We audit operational requirements, define technical scope, and align on product goals before writing code.",
    icon: Search,
  },
  {
    num: "02",
    title: "Architecture & Planning",
    description:
      "We model database schemas, define API contracts, establish security boundaries, and lock milestone deliverables.",
    icon: Compass,
  },
  {
    num: "03",
    title: "Interface Design",
    description:
      "We establish intentional typography, clear data hierarchy, and responsive layouts built for daily operator speed.",
    icon: Paintbrush,
  },
  {
    num: "04",
    title: "Engineering",
    description:
      "Clean TypeScript modules, server-first Next.js App Router rendering, and validated API routes with strict separation of concerns.",
    icon: Terminal,
  },
  {
    num: "05",
    title: "Security & QA",
    description:
      "Type checking, lint gates, authentication verification, and cross-viewport browser checks prior to release.",
    icon: ShieldAlert,
  },
  {
    num: "06",
    title: "Deployment",
    description:
      "Production rollout with environment validation, SEO metadata, sitemaps, and clean observability.",
    icon: Rocket,
  },
  {
    num: "07",
    title: "Maintenance",
    description:
      "Long-term operational iteration, dependency updates, and feature expansion as your user base grows.",
    icon: HeartHandshake,
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Intro Column */}
          <div className="lg:col-span-5 text-left lg:sticky lg:top-28">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
              Delivery Pipeline
            </p>
            <h2
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08] mb-5"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Structured Engineering From Spec to Production
            </h2>
            <p className="text-sm sm:text-base text-[#9C968B] leading-relaxed">
              Every LaunchStack software release follows a seven-stage engineering discipline designed to prevent scope drift, security gaps, and brittle deployments.
            </p>
          </div>

          {/* Numbered Pipeline */}
          <div className="lg:col-span-7 space-y-4">
            {steps.map((step) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                  className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6 flex items-start gap-4 text-left"
                >
                  <div className="p-2.5 rounded-xl bg-[#18181C] border border-[#C9A24D]/25 text-[#C9A24D] shrink-0">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="text-[11px] font-mono text-[#C9A24D] font-semibold">
                        STEP {step.num}
                      </span>
                      <span className="h-px flex-1 bg-white/[0.06]" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#F5F2EB] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">
                      {step.description}
                    </p>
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
