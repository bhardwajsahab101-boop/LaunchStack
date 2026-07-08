"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, Calendar, Users, Coffee, CreditCard, ShoppingBag, Plus } from "lucide-react";

type Product = {
  id: string;
  name: string;
  badge: string;
  description: string;
  features: string[];
  techStack: string[];
  demoHref: string;
  caseStudyId: string;
  mockupType: "dental" | "school" | "cafe";
  status?: "development";
};

const products: Product[] = [
  {
    id: "dental-os",
    name: "Dental OS",
    badge: "Clinic ERP & SaaS",
    description: "The complete, all-in-one operating system for modern dental practices. Manage patient records, complex treatment charts, billing, and automated patient notifications seamlessly.",
    features: [
      "Tooth-wise treatment planning & charting",
      "Automated WhatsApp appointment confirmations",
      "Smart invoicing & outstanding payment trackers",
      "Multi-doctor clinic scheduling & roles",
    ],
    techStack: ["Next.js", "TailwindCSS", "PostgreSQL", "Supabase"],
    demoHref: "/dental-os",
    caseStudyId: "dental-case",
    mockupType: "dental",
  },
  {
    id: "school-os",
    name: "School OS",
    badge: "Education Management System",
    description: "A centralized platform for K-12 and collegiate institutions. Unify student profiles, attendance patterns, mark sheets, fee structure invoicing, and parent communication channels.",
    features: [
      "Real-time attendance & RFID tracking",
      "Automated marksheet generators & analytics",
      "Online fee collection & ledger mapping",
      "Secure student-teacher portal nodes",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Prisma"],
    demoHref: "/school-os",
    caseStudyId: "school-case",
    mockupType: "school",
  },
  {
    id: "cafe-os",
    name: "Cafe OS",
    badge: "Point of Sale & Inventory • Under Development",
    description: "A lightning-fast, offline-first POS system designed for high-volume cafes and restaurants. Manage dynamic recipe inventories, billing workflows, and live kitchen monitor screens.",
    features: [
      "Offline POS sync under 50ms latency",
      "Recipe & raw-material ingredient tracking",
      "Dynamic QR-code tabletop ordering nodes",
      "Real-time kitchen order display monitors",
    ],
    techStack: ["Next.js", "TailwindCSS", "Prisma", "PostgreSQL"],
    demoHref: "#booking?project=cafe-os",
    caseStudyId: "cafe-case",
    mockupType: "cafe",
    status: "development",
  },
];

export default function Projects() {
  const [activeMockupTab, setActiveMockupTab] = useState<Record<string, string>>({
    "school-os": "schedule",
    "cafe-os": "pos",
  });

  // Mockup rendering logic
  const renderProductMockup = (type: "dental" | "school" | "cafe", id: string) => {
    if (type === "dental") {
      return (
        <div className="relative w-full h-full overflow-hidden bg-slate-950 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 bg-[#0a071e]/80 px-4 py-3">
            <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">Dental OS v1.4</span>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[9px] text-emerald-400 font-mono">Live Session</span>
            </div>
          </div>
          {/* Dashboard mockup representation */}
          <div className="p-4 flex-1 flex flex-col gap-3 overflow-hidden text-xs">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white/[0.02] border border-white/[0.04] p-2.5 rounded-lg text-left">
                <span className="text-[9px] text-slate-400">Total Patients</span>
                <p className="text-sm font-bold text-white mt-0.5">1,248</p>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.04] p-2.5 rounded-lg text-left">
                <span className="text-[9px] text-slate-400">Appointments</span>
                <p className="text-sm font-bold text-indigo-400 mt-0.5">24 Today</p>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.04] p-2.5 rounded-lg text-left">
                <span className="text-[9px] text-slate-400">Gross Income</span>
                <p className="text-sm font-bold text-emerald-400 mt-0.5">₹48,250</p>
              </div>
            </div>
            {/* Live patient queue */}
            <div className="flex-1 bg-white/[0.01] border border-white/[0.04] rounded-lg p-3 text-left overflow-hidden flex flex-col">
              <p className="text-[10px] font-bold text-slate-300 mb-2">Today's Appointment Queue</p>
              <div className="space-y-1.5 flex-1 overflow-y-auto pr-1">
                {[
                  { time: "04:30 PM", name: "Dr. Aman Verma", pat: "Rahul Sharma", proc: "Root Canal Therapy", status: "In Chair" },
                  { time: "05:15 PM", name: "Dr. Pooja Iyer", pat: "Sneha Reddy", proc: "Scaling & Polishing", status: "Waiting" },
                  { time: "06:00 PM", name: "Dr. Aman Verma", pat: "Vikram Malhotra", proc: "Orthodontic Aligners", status: "Scheduled" }
                ].map((q, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-md bg-white/[0.02] border border-white/[0.04] text-[10px]">
                    <div>
                      <span className="text-indigo-400 font-mono font-medium">{q.time}</span>
                      <p className="font-semibold text-white mt-0.5">{q.pat}</p>
                      <span className="text-[9px] text-slate-500">{q.proc}</span>
                    </div>
                    <div className="text-right">
                      <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-medium ${
                        q.status === "In Chair" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" :
                        q.status === "Waiting" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                        "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                      }`}>{q.status}</span>
                      <p className="text-[8px] text-slate-400 mt-1">{q.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (type === "school") {
      const activeTab = activeMockupTab[id] || "schedule";
      return (
        <div className="relative w-full h-full overflow-hidden bg-slate-950 flex flex-col text-xs">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 bg-[#0a071e]/80 px-4 py-2">
            <span className="text-[10px] text-slate-400 font-medium uppercase">School OS Console</span>
            <div className="flex bg-white/[0.04] p-0.5 rounded-md border border-white/[0.06]">
              <button
                onClick={() => setActiveMockupTab({ ...activeMockupTab, [id]: "schedule" })}
                className={`px-2 py-1 rounded text-[9px] font-semibold transition-all ${
                  activeTab === "schedule" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Schedule
              </button>
              <button
                onClick={() => setActiveMockupTab({ ...activeMockupTab, [id]: "students" })}
                className={`px-2 py-1 rounded text-[9px] font-semibold transition-all ${
                  activeTab === "students" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Students
              </button>
            </div>
          </div>
          {/* Content */}
          <div className="p-4 flex-1 text-left overflow-hidden flex flex-col">
            {activeTab === "schedule" ? (
              <div className="space-y-2 flex-1 flex flex-col justify-center">
                <p className="text-[10px] text-slate-400 mb-1 font-semibold">Active Classes (Period 4)</p>
                {[
                  { class: "Grade 11-A", sub: "Physics - Electromagnetics", teacher: "Prof. R. Sen", room: "Lab 3" },
                  { class: "Grade 12-B", sub: "Computer Science - React API", teacher: "Prof. S. Das", room: "Room 108" },
                  { class: "Grade 10-C", sub: "Mathematics - Calculus Intro", teacher: "Dr. K. Nair", room: "Room 204" }
                ].map((s, idx) => (
                  <div key={idx} className="p-2 border border-white/[0.04] bg-white/[0.01] rounded-lg flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white">{s.class}</span>
                      <p className="text-[9px] text-slate-400">{s.sub}</p>
                    </div>
                    <div className="text-right text-[9px] text-slate-500">
                      <p className="text-slate-300 font-semibold">{s.teacher}</p>
                      <span className="bg-white/5 px-1 py-0.5 rounded text-[8px]">{s.room}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-1.5 flex-1 overflow-y-auto">
                <p className="text-[10px] text-slate-400 mb-1.5 font-semibold">Quick Gradebook Roster</p>
                {[
                  { name: "Aarav Mehta", roll: "2204", grade: "A+", att: "98%" },
                  { name: "Ishita Roy", roll: "2209", grade: "A", att: "94%" },
                  { name: "Kabir Dev", roll: "2214", grade: "B+", att: "89%" },
                  { name: "Priya Rao", roll: "2221", grade: "A-", att: "96%" }
                ].map((st, idx) => (
                  <div key={idx} className="flex items-center justify-between p-1.5 border-b border-white/[0.04] text-[9px]">
                    <div className="flex items-center gap-2">
                      <span className="h-5 w-5 bg-indigo-500/10 rounded-full text-indigo-400 font-bold flex items-center justify-center text-[8px]">
                        {st.name[0]}
                      </span>
                      <div>
                        <span className="font-medium text-white">{st.name}</span>
                        <span className="text-[8px] text-slate-500 ml-1">#{st.roll}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 font-bold">{st.grade}</span>
                      <span className="text-slate-400 font-mono">{st.att}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (type === "cafe") {
      return (
        <div className="relative w-full h-full overflow-hidden bg-[#070b19] flex flex-col text-xs font-sans">
          {/* Blueprint Grid Lines & Axis */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          {/* Outer Border Calibration Ticks */}
          <div className="absolute inset-x-0 top-0 h-1 bg-indigo-500/10 border-b border-indigo-500/20 flex justify-between px-6 text-[8px] text-indigo-400/50 font-mono">
            <span>0.0mm</span>
            <span>50.0mm</span>
            <span>100.0mm</span>
          </div>
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 bg-[#0a071e]/90 px-4 py-2 relative z-10">
            <span className="text-[10px] text-indigo-300 font-mono tracking-wider">DEV // CAFE_OS_ENGINE</span>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
              <span className="text-[9px] text-amber-400 font-mono font-bold uppercase tracking-widest">Building</span>
            </div>
          </div>

          {/* Blueprint Layout Area */}
          <div className="p-4 flex-1 flex flex-col gap-3 relative z-10 select-none text-left">
            {/* Outline of simulated POS UI layout */}
            <div className="flex-1 border border-indigo-500/20 border-dashed rounded-xl p-3 flex flex-col justify-between relative overflow-hidden bg-indigo-950/5">
              
              {/* Construction crosshair */}
              <div className="absolute top-2 right-2 text-indigo-500/30 font-mono text-[9px]">
                [ 400x300px SCALE ]
              </div>
              
              {/* Blueprint Outline Elements */}
              <div className="space-y-2 opacity-40">
                <div className="h-3 w-1/3 bg-indigo-500/20 rounded" />
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-10 border border-indigo-500/30 rounded-lg flex items-center justify-center text-[8px] font-mono text-indigo-400">
                    MENU_GRID
                  </div>
                  <div className="h-10 border border-indigo-500/30 rounded-lg flex items-center justify-center text-[8px] font-mono text-indigo-400">
                    TABLE_MAP
                  </div>
                  <div className="h-10 border border-indigo-500/30 rounded-lg flex items-center justify-center text-[8px] font-mono text-indigo-400">
                    CART_CHECK
                  </div>
                </div>
              </div>

              {/* Dev Center Overlapping Glass Card */}
              <div className="absolute inset-3 rounded-xl border border-amber-500/20 bg-[#0c0926]/95 backdrop-blur-md p-3.5 flex flex-col justify-between shadow-2xl">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] text-amber-400 font-mono font-bold tracking-wider uppercase bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                      Phase: Core MVP Setup
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono font-semibold">76% Done</span>
                  </div>
                  
                  <h4 className="text-white font-bold text-xs mt-2 tracking-wide uppercase">Cafe OS Register</h4>
                  <p className="text-[8px] text-slate-400 mt-1 leading-normal">
                    Compiling local database synchronization and recipes manager submodules.
                  </p>
                </div>

                {/* Roadmaps and progress lines */}
                <div className="space-y-1.5 mt-2">
                  {[
                    { label: "Offline Sync Engine", pct: 94 },
                    { label: "Live Kitchen Monitor Screen", pct: 50 },
                    { label: "Recipe Inventory Mapper", pct: 85 }
                  ].map((task, idx) => (
                    <div key={idx} className="text-[8px]">
                      <div className="flex justify-between text-slate-400 mb-0.5">
                        <span className="font-mono">{task.label}</span>
                        <span className="font-mono text-indigo-300">{task.pct}%</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-1000" 
                          style={{ width: `${task.pct}%` }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Compile indicators */}
                <div className="flex items-center gap-1.5 text-[8px] text-indigo-400 font-mono border-t border-white/5 pt-2 mt-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-ping" />
                  <span>WAITLIST OPEN FOR BETA ACCESS</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="products" className="py-12 sm:py-16 relative bg-[#030014]">
      {/* Visual separators / background glows */}
      <div className="glow-orb top-[40%] right-[5%] w-[350px] h-[350px] bg-indigo-500/5 animate-pulse-slow" />
      <div className="glow-orb bottom-[10%] left-[5%] w-[400px] h-[400px] bg-violet-500/5 animate-pulse-slow" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4"
          >
            <span>Proprietary Products</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Software Products We've Built
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-base text-slate-400"
          >
            Instead of just building client projects, we develop full-scale software ecosystems. These projects showcase our high-fidelity design standards and engineering capabilities.
          </motion.p>
        </div>

        {/* Product Cards Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16 lg:space-y-24"
        >
          {products.map((product, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.article
                key={product.id}
                variants={cardVariants}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 glass rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden group shadow-[0_12px_40px_rgba(0,0,0,0.5)] border transition-all duration-300 ${
                  product.status === "development" 
                    ? "border-amber-500/10 hover:border-amber-500/20" 
                    : "border-white/[0.04] hover:border-white/[0.08]"
                }`}
              >
                {/* Glow behind card on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-transparent to-violet-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />

                {/* Info Content Column */}
                <div className={`lg:col-span-7 flex flex-col justify-center ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                      {product.badge}
                    </span>
                    {product.status === "development" && (
                      <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-[9px] font-bold text-amber-400 uppercase tracking-widest animate-pulse">
                        Dev Phase
                      </span>
                    )}
                  </div>
                  
                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl leading-tight">
                    {product.name}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
                    {product.description}
                  </p>

                  {/* Bulleted Features */}
                  <ul className="mt-6 space-y-2.5">
                    {product.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badge pills */}
                  <div className="mt-6 flex flex-wrap gap-2 items-center">
                    <span className="text-xs text-slate-500 font-medium mr-1">Stack:</span>
                    {product.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-xs font-mono text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA actions */}
                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <Link
                      href={product.demoHref}
                      className={`inline-flex items-center justify-center rounded-xl font-semibold text-xs sm:text-sm px-5 py-3 transition-colors shadow-lg gap-1.5 ${
                        product.status === "development"
                          ? "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/10"
                          : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/10"
                      }`}
                    >
                      {product.status === "development" ? (
                        <>
                          <span>Join Waitlist</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </>
                      )}
                    </Link>

                    <a
                      href={product.status === "development" ? product.demoHref : `#${product.caseStudyId}`}
                      className="inline-flex items-center justify-center rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-slate-300 hover:text-white font-semibold text-xs sm:text-sm px-5 py-3 transition-all"
                    >
                      {product.status === "development" ? "System Architecture" : "Case Study"}
                    </a>
                  </div>
                </div>

                {/* Mockup Preview Column */}
                <div className={`lg:col-span-5 relative ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A071E] aspect-[4/3] shadow-2xl shadow-indigo-500/5 group-hover:shadow-indigo-500/10 transition-shadow duration-500">
                    {/* Visual Browser Dots */}
                    <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#030014]/60 px-4 py-2 bg-gradient-to-r from-transparent to-[#0e0a29]/30">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-500/70" />
                        <span className="h-2 w-2 rounded-full bg-amber-500/70" />
                        <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
                      </div>
                      <div className="text-[9px] text-slate-500 font-mono truncate max-w-[150px]">
                        demo.launchstack.com/{product.id}
                      </div>
                      <div className="w-4 h-4" />
                    </div>

                    {/* Interactive container */}
                    <div className="w-full h-[calc(100%-25px)] bg-slate-950/40">
                      {renderProductMockup(product.mockupType, product.id)}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
   