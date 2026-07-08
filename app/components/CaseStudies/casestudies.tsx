"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Server, Globe, Shield, Database, ChevronRight } from "lucide-react";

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
    title: "Revolutionizing Dental Clinic Workflows",
    subtitle: "How LaunchStack designed and engineered Dental OS to scale operational efficiency by 40%.",
    client: "National Dental Care Group",
    metric: "40%+",
    metricLabel: "Increase in Daily Patient Throughput",
    problem: "Dental clinics rely on fragmented software for calendar schedules, patient forms, and billing invoicing. Doctors waste up to 2 hours daily updating clinical notes across legacy interfaces with high data duplication.",
    solution: "We engineered a modular ERP system with single-screen patient dashboards, interactive graphical tooth-charts, and automated WhatsApp triggers. The backend handles real-time concurrency for up to 50 active doctors per clinic node.",
    architecture: {
      frontend: "Next.js, TailwindCSS, Geist Custom Design Tokens",
      backend: "Next.js Serverless Routes, Node Edge Engine",
      database: "Supabase PostgreSQL Database, Prisma Client",
      description: "Distributed edge databases sync patient clinical notes and queues across multi-tenant architectures under 15ms latency.",
    },
    results: [
      "Reduced patient booking drop-off rates by 28% via automated reminders.",
      "Eliminated clinical-entry delays entirely with a unified patient timeline.",
      "Saved administrative receptionists an average of 4.5 hours per week.",
      "Secured 100% HIPAA compliance through encrypted database fields.",
    ],
  },
  {
    id: "school-case",
    title: "Scaling Classrooms to the Cloud",
    subtitle: "Unifying classroom rosters, grade books, and ledger payments under one scalable system.",
    client: "Apex Academic Foundation",
    metric: "50k+",
    metricLabel: "Active Student Profiles Synced",
    problem: "Manual attendance records, offline exams, and cash fee payments led to massive accounting discrepancies and communication friction between parents and school administrations.",
    solution: "We built School OS—a unified ERP platform that manages real-time student profiling, RFID-triggered attendance trackers, dynamic report card generators, and a secure online fee ledger payment gateway.",
    architecture: {
      frontend: "React, TypeScript, TailwindCSS v4",
      backend: "Node.js Express Microservices on AWS ECS",
      database: "PostgreSQL Database hosted on AWS RDS",
      description: "Auto-scaling microservices decouple administrative processes, report card generation, and live message push nodes.",
    },
    results: [
      "Digitized and processed over ₹1.2 Cr in quarterly academic fee structures.",
      "94% parental engagement rate on academic notices and reports.",
      "Automatic report card rendering time reduced from 5 days to 2 seconds.",
      "Zero server downtime recorded across heavy exam result publication cycles.",
    ],
  },
];

export default function CaseStudies() {
  const [activeCase, setActiveCase] = useState<string>("dental-case");
  const [activeSection, setActiveSection] = useState<"overview" | "architecture" | "results">("overview");

  const selectedCase = caseStudies.find((c) => c.id === activeCase) || caseStudies[0];

  return (
    <section id="case-studies" className="py-12 sm:py-16 relative bg-[#030014] border-t border-white/[0.04]">
      {/* Background glowing blob */}
      <div className="glow-orb top-[40%] left-[5%] w-[420px] h-[420px] bg-indigo-500/5 animate-pulse-slow" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4"
          >
            <span>Case Studies</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Technical Showcases
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-base text-slate-400"
          >
            We take pride in our architecture and code quality. Dive deep into the engineering, database choices, and real-world results of our recent projects.
          </motion.p>
        </div>

        {/* Tab Controls (Project Selector) */}
        <div className="flex justify-center gap-4 mb-10">
          {caseStudies.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveCase(c.id);
                setActiveSection("overview");
              }}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-300 ${
                activeCase === c.id
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/15"
                  : "bg-white/[0.02] border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {c.client}
            </button>
          ))}
        </div>

        {/* Main Case Case Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 glass rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/[0.04]">
          {/* Left panel: Info Summary & Metric */}
          <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8 text-left">
            <div>
              <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider">
                Case Showcase
              </span>
              <h3 className="text-xl font-bold text-white mt-1.5 mb-3 leading-tight">
                {selectedCase.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {selectedCase.subtitle}
              </p>
            </div>

            {/* Huge Metric callout */}
            <div className="bg-white/[0.02] border border-white/[0.04] p-5 rounded-2xl">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {selectedCase.metric}
              </span>
              <p className="text-xs text-slate-400 font-medium mt-1">
                {selectedCase.metricLabel}
              </p>
            </div>
          </div>

          {/* Right panel: Details with Sections */}
          <div className="lg:col-span-8 flex flex-col text-left">
            {/* Section tabs: Overview, Architecture, Results */}
            <div className="flex border-b border-white/10 gap-6 mb-6 pb-2.5">
              {[
                { id: "overview", label: "Overview" },
                { id: "architecture", label: "Architecture" },
                { id: "results", label: "Impact & Results" },
              ].map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => setActiveSection(sec.id as any)}
                  className={`text-xs sm:text-sm font-semibold pb-1.5 transition-colors relative ${
                    activeSection === sec.id ? "text-indigo-400" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {sec.label}
                  {activeSection === sec.id && (
                    <motion.div
                      layoutId="case-sec-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Dynamic Content */}
            <div className="flex-1 min-h-[220px]">
              <AnimatePresence mode="wait">
                {activeSection === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        The Challenge
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {selectedCase.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Our Solution
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {selectedCase.solution}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeSection === "architecture" && (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Tech details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-white/[0.02] border border-white/[0.04] p-3.5 rounded-xl flex items-start gap-3">
                        <Globe className="w-5 h-5 text-indigo-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase">Frontend</p>
                          <p className="text-xs font-semibold text-white mt-1">{selectedCase.architecture.frontend}</p>
                        </div>
                      </div>
                      <div className="bg-white/[0.02] border border-white/[0.04] p-3.5 rounded-xl flex items-start gap-3">
                        <Server className="w-5 h-5 text-violet-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase">Backend Service</p>
                          <p className="text-xs font-semibold text-white mt-1">{selectedCase.architecture.backend}</p>
                        </div>
                      </div>
                      <div className="bg-white/[0.02] border border-white/[0.04] p-3.5 rounded-xl flex items-start gap-3">
                        <Database className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[10px] text-slate-500 font-bold uppercase">Database Layer</p>
                          <p className="text-xs font-semibold text-white mt-1">{selectedCase.architecture.database}</p>
                        </div>
                      </div>
                    </div>

                    {/* Architecture description */}
                    <div className="border-t border-white/5 pt-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        Architectural Overview
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {selectedCase.architecture.description}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeSection === "results" && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Tangible Impact Metrics
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {selectedCase.results.map((res, ridx) => (
                        <div key={ridx} className="flex gap-2.5 items-start bg-white/[0.01] border border-white/[0.03] p-3.5 rounded-xl">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                          <span className="text-xs sm:text-sm text-slate-300 leading-normal">{res}</span>
                        </div>
                      ))}
                    </div>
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
