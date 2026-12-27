"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Server, Globe, Database } from "lucide-react";

type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  metric: string;
  metricLabel: string;
  problem: string;
  solution: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    description: string;
  };
  results: string[];
};

const caseStudies: CaseStudy[] = [
  {
    id: "dental-case",
    title: "DentalOS: Clinical Practice Architecture",
    subtitle: "Designing a unified clinic operating system for dental workflows.",
    client: "DentalOS Architecture",
    metric: "Role-Scoped",
    metricLabel: "Access Isolation Across Clinic Staff",
    problem:
      "Dental clinics frequently juggle paper treatment charts, disconnected calendar software, and manual invoicing—creating front-desk reconciliation errors.",
    solution:
      "We built a single-pane clinic console combining patient histories, tooth-wise clinical procedure records, doctor-wise chair schedules, and itemized billing ledgers.",
    architecture: {
      frontend: "Next.js, TypeScript, Tailwind CSS",
      backend: "Next.js Route Handlers, Node Runtime",
      database: "MongoDB / Mongoose Operational Schemas",
      description:
        "Tooth-level treatment records connect directly to itemized clinic invoices and balance-due ledgers without duplicate data entry.",
    },
    results: [
      "Centralized digital patient history replacing fragmented paper charts.",
      "Automated WhatsApp and SMS reminder workflows for scheduled visits.",
      "Role-scoped permissions separating doctor, receptionist, and admin actions.",
      "Structured CSV/Excel export support for clinic accounting.",
    ],
  },
  {
    id: "school-case",
    title: "SchoolOS: Institutional Operations Node",
    subtitle: "Unifying student rosters, parent portal access, and fee ledgers.",
    client: "SchoolOS Architecture",
    metric: "Row-Level",
    metricLabel: "PostgreSQL Data Isolation",
    problem:
      "Paper attendance registers, manual report cards, and scattered fee spreadsheets slow down school administrators and leave parents disconnected.",
    solution:
      "SchoolOS unifies student enrollment, daily attendance roll-calls, tuition ledgers, academic report cards, and a phone-authenticated parent portal.",
    architecture: {
      frontend: "Next.js, React 19, TypeScript, Tailwind CSS",
      backend: "Next.js Route Handlers, Server-Only Service Layer",
      database: "Supabase PostgreSQL with Row Level Security",
      description:
        "Decoupled roster, attendance, and ledger schemas enforce strict institutional boundaries while keeping daily roll-calls fast on mobile or desktop.",
    },
    results: [
      "Phone-based parent portal for attendance, notices, and fee receipts.",
      "Fast classroom roll-call logging with absence alert triggers.",
      "Digital report card generation with verification links.",
      "Term tuition fee tracking with clear outstanding balance records.",
    ],
  },
];

export default function CaseStudies() {
  const [activeCase, setActiveCase] = useState<string>("dental-case");
  const [activeSection, setActiveSection] = useState<"overview" | "architecture" | "results">("overview");

  const selectedCase = caseStudies.find((c) => c.id === activeCase) || caseStudies[0];

  return (
    <section id="case-studies" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
              Technical Showcases
            </p>
            <h2
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB]"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Inside Our Product Engineering
            </h2>
          </div>

          <div className="flex gap-2.5">
            {caseStudies.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCase(c.id);
                  setActiveSection("overview");
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  activeCase === c.id
                    ? "bg-[#C9A24D] border-[#C9A24D] text-[#09090B]"
                    : "bg-[#111114] border-white/10 text-[#9C968B] hover:text-[#F5F2EB]"
                }`}
              >
                {c.client}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-white/[0.09] bg-[#111114] p-6 sm:p-8 lg:p-10 text-left">
          <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
            <div>
              <span className="text-[10px] font-mono text-[#C9A24D] uppercase tracking-widest block">
                System Deep-Dive
              </span>
              <h3 className="text-xl font-semibold text-[#F5F2EB] mt-2 mb-3">
                {selectedCase.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed mb-6">
                {selectedCase.subtitle}
              </p>
            </div>

            <div className="rounded-xl border border-[#C9A24D]/25 bg-[#18181C] p-5">
              <span className="text-2xl font-semibold text-[#E5C883] block">
                {selectedCase.metric}
              </span>
              <p className="text-xs text-[#9C968B] mt-1">{selectedCase.metricLabel}</p>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            <div className="flex border-b border-white/10 gap-6 mb-6 pb-2.5">
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "architecture", label: "Architecture" },
                  { id: "results", label: "Capabilities" },
                ] as const
              ).map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSection(sec.id)}
                  className={`text-xs sm:text-sm font-semibold pb-1.5 transition-colors relative ${
                    activeSection === sec.id ? "text-[#C9A24D]" : "text-[#9C968B] hover:text-[#F5F2EB]"
                  }`}
                >
                  {sec.label}
                  {activeSection === sec.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A24D]" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex-1 min-h-[210px]">
              <AnimatePresence mode="wait">
                {activeSection === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div>
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#C9A24D] mb-1.5">
                        Operational Problem
                      </h4>
                      <p className="text-sm text-[#F5F2EB]/90 leading-relaxed">{selectedCase.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#C9A24D] mb-1.5">
                        Engineered Solution
                      </h4>
                      <p className="text-sm text-[#9C968B] leading-relaxed">{selectedCase.solution}</p>
                    </div>
                  </motion.div>
                )}

                {activeSection === "architecture" && (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="rounded-xl border border-white/[0.07] bg-[#09090B] p-4">
                        <Globe className="w-4 h-4 text-[#C9A24D] mb-2" />
                        <p className="text-[10px] font-mono uppercase text-[#9C968B]">Frontend</p>
                        <p className="text-xs font-medium text-[#F5F2EB] mt-1">{selectedCase.architecture.frontend}</p>
                      </div>
                      <div className="rounded-xl border border-white/[0.07] bg-[#09090B] p-4">
                        <Server className="w-4 h-4 text-[#C9A24D] mb-2" />
                        <p className="text-[10px] font-mono uppercase text-[#9C968B]">Backend</p>
                        <p className="text-xs font-medium text-[#F5F2EB] mt-1">{selectedCase.architecture.backend}</p>
                      </div>
                      <div className="rounded-xl border border-white/[0.07] bg-[#09090B] p-4">
                        <Database className="w-4 h-4 text-[#C9A24D] mb-2" />
                        <p className="text-[10px] font-mono uppercase text-[#9C968B]">Database</p>
                        <p className="text-xs font-medium text-[#F5F2EB] mt-1">{selectedCase.architecture.database}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#9C968B] leading-relaxed">
                      {selectedCase.architecture.description}
                    </p>
                  </motion.div>
                )}

                {activeSection === "results" && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                  >
                    {selectedCase.results.map((res) => (
                      <div
                        key={res}
                        className="flex gap-2.5 items-start rounded-xl border border-white/[0.07] bg-[#09090B] p-3.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C9A24D] mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm text-[#F5F2EB]/90 leading-relaxed">{res}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
