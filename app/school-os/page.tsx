"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Check,
  Users,
  Calendar,
  Activity,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  TrendingUp,
  Clock,
  Phone,
  Heart,
  UploadCloud,
  HeadphonesIcon,
  Search,
  GraduationCap,
  Building2,
  X
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function SchoolOSPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [formData, setFormData] = useState({ name: "", mobile: "", school: "" });

  const openForm = (plan: string) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await fetch("/api/school-os/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          school: formData.school,
          mobile: formData.mobile,
          plan: selectedPlan
        })
      });
    } catch (err) {
      console.error("Failed to save trial to database, opening WhatsApp fallback directly", err);
    }

    const text = `Hello LaunchStack!\nI would like to start my free trial for School OS (EduManage).\n\n*Name:* ${formData.name}\n*School/Institute:* ${formData.school}\n*Mobile:* ${formData.mobile}\n*Plan:* ${selectedPlan}`;
    const url = `https://wa.me/918950817515?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070514] text-slate-100 font-sans selection:bg-violet-500/30 selection:text-violet-200 overflow-clip">
      <Navbar />

      {/* SECTION 1: Hero */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 max-w-7xl mx-auto px-6">
        {/* Decorative Blur Backgrounds */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left Text Column */}
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="lg:col-span-5 max-w-xl z-10 text-left"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold tracking-widest uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
              Next-Gen School Digitization
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
              Spend less time on paperwork. <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-200 bg-clip-text text-transparent">Manage everything from one dashboard.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-sm sm:text-base text-slate-400 mb-8 leading-relaxed">
              Track student demographics, mark and review daily attendance logs, coordinate billing & monthly fees, and upload files in minutes.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 mb-10">
              <button 
                onClick={() => openForm("School OS Demo Request")}
                className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-violet-600 text-white font-semibold text-base hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/20 transition-all cursor-pointer"
              >
                Start Demo Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => openForm("School OS Admin Login Setup")}
                className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-transparent text-slate-300 hover:text-white font-semibold text-base border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer"
              >
                Admin Login
              </button>
            </motion.div>

            <motion.div variants={fadeIn} className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8 text-left">
              {[
                { title: "Fast", desc: "SETUP IN MINUTES" },
                { title: "Simple", desc: "INTUITIVE UX" },
                { title: "Secure", desc: "CLOUD PROTECTED" }
              ].map((v, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-base font-bold text-white leading-none">{v.title}</h4>
                  <span className="text-[9px] text-slate-500 font-mono tracking-wider font-semibold block uppercase">{v.desc}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Mockup Column */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative z-10 w-full"
          >
            {/* Live Interactive CSS Dashboard Representation */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#090818]/90 backdrop-blur-xl">
              
              {/* Browser Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0c0a22] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="bg-white/5 border border-white/[0.06] rounded-md px-16 py-0.5 text-[9px] text-slate-400 font-mono select-all">
                  edumanage.com/dashboard
                </div>
                <div className="w-4 h-4" />
              </div>

              {/* EduManage Inner Header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.04] bg-[#0c0a22]/40">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-violet-600/10 border border-violet-500/30 text-violet-400 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-white font-sans tracking-wide">EduManage</span>
                </div>
                <div className="hidden sm:flex items-center gap-5 text-[9px] text-slate-400 font-mono tracking-widest font-semibold">
                  <span className="hover:text-white cursor-pointer transition-colors">FEATURES</span>
                  <span className="hover:text-white cursor-pointer transition-colors">WORKFLOWS</span>
                  <span className="hover:text-white cursor-pointer transition-colors">PRICING</span>
                  <span className="hover:text-white cursor-pointer transition-colors">DEMO</span>
                </div>
                <button className="text-[10px] px-3 py-1 rounded-md border border-violet-500/30 bg-violet-500/10 text-violet-300 font-bold hover:bg-violet-500/20 transition-all">
                  Sign In
                </button>
              </div>

              {/* Interactive Dashboard Contents */}
              <div className="p-5 grid md:grid-cols-3 gap-4 text-left select-none">
                
                {/* Panel 1: Directory Page */}
                <div className="rounded-xl border border-white/[0.05] bg-white/[0.01] p-3 flex flex-col justify-between h-[180px]">
                  <div>
                    <div className="relative mb-3">
                      <Search className="w-3.5 h-3.5 text-slate-600 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input 
                        disabled 
                        type="text" 
                        placeholder="Search students..." 
                        className="w-full bg-white/[0.03] border border-white/5 rounded-lg pl-8 pr-2 py-1 text-[10px] text-slate-300 focus:outline-none" 
                      />
                    </div>
                    
                    <div className="space-y-2">
                      {[
                        { name: "Ayush Kumar", roll: "Roll No. 12", class: "Class 1", initial: "AK" },
                        { name: "Neha Verma", roll: "Roll No. 04", class: "Class 1", initial: "NV" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-1.5 rounded-lg bg-white/[0.02] border border-white/[0.03]">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 text-[9px] font-bold flex items-center justify-center">
                              {item.initial}
                            </div>
                            <div className="text-[9px]">
                              <p className="font-bold text-slate-200 leading-none">{item.name}</p>
                              <span className="text-[8px] text-slate-500 block mt-0.5">{item.roll}</span>
                            </div>
                          </div>
                          <span className="text-[8px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 font-bold">{item.class}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-1 text-center bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded text-[8px] font-semibold text-slate-400 mt-2 transition-colors">
                    Directory page
                  </button>
                </div>

                {/* Panel 2: Attendance Logs */}
                <div className="rounded-xl border border-white/[0.05] bg-white/[0.01] p-3 flex flex-col justify-between h-[180px]">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[8px] text-slate-400 font-bold tracking-wider font-mono">ATTENDANCE LOGS</span>
                      <span className="text-[7px] text-slate-500 font-bold font-mono">JUNE 2026</span>
                    </div>

                    <div className="space-y-3 pt-1">
                      {[
                        { name: "Ayush K.", logs: ["P", "P", "A", "P"] },
                        { name: "Neha V.", logs: ["P", "P", "P", "P"] }
                      ].map((student, sidx) => (
                        <div key={sidx} className="flex items-center justify-between text-[9px] border-b border-white/[0.03] pb-2">
                          <span className="font-semibold text-slate-300">{student.name}</span>
                          <div className="flex gap-1">
                            {student.logs.map((log, lidx) => (
                              <span 
                                key={lidx} 
                                className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[7px] font-bold leading-none ${
                                  log === "P" 
                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                }`}
                              >
                                {log}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-1 text-center bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded text-[8px] font-semibold text-slate-400 mt-2 transition-colors">
                    Attendance logs
                  </button>
                </div>

                {/* Panel 3: Tuition Billing */}
                <div className="rounded-xl border border-white/[0.05] bg-white/[0.01] p-3 flex flex-col justify-between h-[180px]">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[8px] text-slate-400 font-bold tracking-wider font-mono">TUITION BILLING</span>
                      <span className="text-[8px] text-rose-400 font-bold font-mono">₹12,000 OWED</span>
                    </div>

                    <div className="space-y-2">
                      {[
                        { label: "Class 1 Fees", amt: "₹500", status: "PAID", ok: true },
                        { label: "Class 3 Fees", amt: "₹700", status: "UNPAID", ok: false }
                      ].map((bill, bidx) => (
                        <div key={bidx} className="p-1.5 border border-white/[0.03] bg-white/[0.01] rounded-lg flex items-center justify-between text-[9px]">
                          <div>
                            <span className="font-semibold text-slate-300 leading-none">{bill.label}</span>
                            <span className="text-[8px] text-slate-500 font-mono block mt-0.5">{bill.amt}</span>
                          </div>
                          <span className={`text-[7px] px-1.5 py-0.5 rounded font-bold tracking-wide ${
                            bill.ok 
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                              : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          }`}>{bill.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-1 text-center bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 rounded text-[8px] font-semibold text-slate-400 mt-2 transition-colors">
                    Billing & Fees
                  </button>
                </div>

              </div>

              {/* Bottom Dashboard Stats Row */}
              <div className="px-5 py-4 border-t border-white/[0.04] bg-[#0c0a22]/30 grid grid-cols-2 gap-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-500 block uppercase font-mono tracking-wider">STUDENTS</span>
                    <span className="text-sm font-bold text-white">120+</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[8px] text-slate-500 block uppercase font-mono tracking-wider">ATTENDANCE TODAY</span>
                    <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                      96.4% <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: 6 Cards Grid */}
      <section className="py-24 border-t border-white/5 bg-[#0a081a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Complete Education Administration Node</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {[
              { icon: Users, color: "text-purple-400", bg: "bg-purple-400/10", title: "Student Roster", desc: "Consolidated profiles mapping academic history, fee ledgers, and emergency contacts." },
              { icon: Calendar, color: "text-blue-400", bg: "bg-blue-400/10", title: "Attendance Logs", desc: "Live roll-call tracking, RFID swipe integration, and automated absent text alert triggers." },
              { icon: Activity, color: "text-amber-400", bg: "bg-amber-400/10", title: "Smart Scheduling", desc: "Resolve class conflicts automatically. Generate customized timetables for teachers and rooms." },
              { icon: CreditCard, color: "text-emerald-400", bg: "bg-emerald-400/10", title: "Tuition Invoices", desc: "Invoicing routines mapping structural term fees, activity fees, and sibling discount variables." },
              { icon: MessageSquare, color: "text-rose-400", bg: "bg-rose-400/10", title: "Automated Alerts", desc: "Keep parents informed via SMS and WhatsApp confirmation triggers for events and payments." },
              { icon: ShieldCheck, color: "text-indigo-400", bg: "bg-indigo-400/10", title: "Roles & Permissions", desc: "Role-scoped secure access logs for teachers, cashiers, registrars, and principals." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                className="bg-[#0c0a22]/50 p-6 rounded-2xl border border-white/5 hover:border-violet-500/30 transition-colors flex flex-col items-start"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.bg}`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Detailed Dashboard Highlights */}
      <section id="tour" className="py-24 bg-[#070514]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Centralized Institutional Control</h2>
            <p className="text-slate-400">Streamlining school administration so educators can focus on classrooms.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Attendance Dashboard", desc: "Real-time roll-call stats, monthly attendance reports, and quick filters for sections.", img: "/dashboard.png" },
              { title: "Tuition Tracking", desc: "Interactive billing ledgers mapping individual dues, pending alerts, and payment receipts.", img: "/patients.png" },
              { title: "Parent Communication", desc: "Central logs dispatching WhatsApp notices, attendance warnings, and card report reviews.", img: "/appointments.png" },
              { title: "Staff Portals", desc: "Timetables, schedule calendars, and marksheet uploading structures built for teachers.", img: "/dashboard.png" },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="bg-[#0c0a22]/30 rounded-2xl border border-white/5 overflow-hidden flex flex-col"
              >
                <div className="h-48 relative bg-slate-800 border-b border-white/5 overflow-hidden">
                  <Image src={item.img} alt={item.title} fill className="object-cover object-top opacity-80 hover:opacity-100 transition-all duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Choose Us (Split) */}
      <section className="py-24 bg-[#0a081a] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1fr_1.5fr] gap-12 items-center">
            
            {/* Left Col */}
            <div>
              <div className="inline-block mb-4 px-3 py-1 rounded bg-violet-500/10 text-violet-400 text-xs font-bold tracking-wider uppercase">
                Why Choose Us
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Designed for Schools.<br/>Optimized for Administration.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                By bridging parent-teacher portals, ledger invoicing records, and attendance updates, EduManage unifies school data to optimize daily administrative workloads.
              </p>
            </div>

            {/* Middle Col (List) */}
            <div className="space-y-5">
              {[
                "Save 10+ Admin Hours Weekly",
                "98% RFID Attendance Accuracy",
                "Track Student Ledger History",
                "Reduce Payment Outstanding Dues",
                "100% Secure Student Portals"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-violet-400" />
                  </div>
                  <span className="text-slate-300 font-medium">{text}</span>
                </div>
              ))}
            </div>

            {/* Right Col (Image + Stats) */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] bg-[#0c0a22]/50">
                <Image src="/school_admin.png" alt="School Administration" fill className="object-cover" />
              </div>

              {/* Floating Stat 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                className="absolute top-6 -left-8 md:-left-12 bg-[#0c0a22] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-4"
              >
                <div>
                  <div className="text-lg font-bold text-white">1,248</div>
                  <div className="text-xs text-slate-400">Total Enrollment</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
              </motion.div>

              {/* Floating Stat 2 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
                className="absolute top-1/4 -right-6 md:-right-10 bg-[#0c0a22] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-violet-500/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">96.4%</div>
                  <div className="text-xs text-slate-400">Attendance Avg</div>
                </div>
              </motion.div>

              {/* Floating Stat 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#0c0a22] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3 w-max"
              >
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">₹2.4 Lakhs</div>
                  <div className="text-xs text-slate-400">Fees Collected This Month</div>
                </div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: Pricing */}
      <section id="pricing" className="py-24 bg-[#070514]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Simple, Transparent Pricing</h2>
            <p className="text-slate-400">Empower your school with modern administration tools today.</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 items-start">
            
            {/* Starter */}
            <div className="bg-[#0c0a22]/50 border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">Starter</h3>
              <p className="text-xs text-slate-400 mb-6">Perfect for small academies & coaching clinics</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-white">₹999</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Up to 100 Students</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Basic Attendance Log</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Tuition Invoicing</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Up to 5 Teacher Accounts</li>
              </ul>
              <button onClick={() => openForm("Starter (100 Students Limit)")} className="w-full py-3 rounded-lg border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-colors">
                Start Free Trial
              </button>
            </div>

            {/* Professional */}
            <div className="bg-[#0c0a22]/50 border-2 border-violet-500 rounded-2xl p-8 relative transform md:-translate-y-4 shadow-xl shadow-violet-500/10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-violet-500 text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Professional</h3>
              <p className="text-xs text-slate-400 mb-6">Ideal for K-12 private institutions</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-white">₹1,999</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Students</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> RFID Attendance Logging</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Automated SMS & WhatsApp Notices</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Marks & Timetable Builders</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority Support</li>
              </ul>
              <button onClick={() => openForm("Professional (Unlimited Students)")} className="w-full py-3 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500 transition-colors">
                Start Free Trial
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-[#0c0a22]/50 border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">Enterprise</h3>
              <p className="text-xs text-slate-400 mb-6">Multi-branch institutional systems</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-white">Custom</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Multi-Campus Dashboards</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Dedicated Cloud Server Setup</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Automated Ledger Sync Nodes</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> API Custom Integrations</li>
              </ul>
              <button onClick={() => openForm("Enterprise (Multi-campus)")} className="w-full py-3 rounded-lg border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-colors">
                Contact Us
              </button>
            </div>

            {/* Start Free Demo Info Box */}
            <div className="bg-violet-500/5 border border-violet-500/20 rounded-2xl p-8 flex flex-col justify-center h-full">
              <h3 className="text-xl font-bold text-violet-400 mb-3">Book Your Institution Tour</h3>
              <p className="text-sm text-slate-400 mb-6">Let our team build a custom environment demo map matching your school classes.</p>
              <ul className="space-y-3 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-violet-400" /> No Credit Card Required</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-violet-400" /> Simulated Student Roster</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-violet-400" /> 14 Days Free Demo</li>
              </ul>
              <button onClick={() => openForm("School OS Free Tour")} className="w-full py-3 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500 transition-colors mb-4 flex justify-center items-center gap-2">
                <Activity className="w-4 h-4" /> Book Free Institution Tour
              </button>
              <p className="text-xs text-center text-slate-400 flex items-center justify-center gap-1">
                <Phone className="w-3 h-3" /> or Call us at <span className="font-bold text-slate-300">+91 12345 67890</span>
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: Trusted By (Footer Top) */}
      <section className="py-16 border-t border-white/5 bg-[#0a081a]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-center text-2xl font-bold text-white mb-12">Trusted by K-12 Educational Institutions</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Secure Student Data</h4>
                <p className="text-xs text-slate-400">Encrypted databases and role-scoped permissions safeguard files.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                <UploadCloud className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Easy Ledger Migration</h4>
                <p className="text-xs text-slate-400">Import student directories and previous outstanding fee tables easily.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0">
                <HeadphonesIcon className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Admin Onboarding</h4>
                <p className="text-xs text-slate-400">Our customer team supports school staff onboarding tutorials.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Made in India</h4>
                <p className="text-xs text-slate-400">Built with <span className="text-rose-500">♥</span> for Indian Private Schools & Colleges</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070514]/85 backdrop-blur-sm px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0c0a22] border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl text-left"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-2xl font-bold text-white">Start Free Trial</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-md border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-400 mb-6">You have selected the <span className="text-violet-400 font-semibold">{selectedPlan}</span> plan. Fill out the details to proceed to WhatsApp.</p>
            
            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Your Name</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#070514] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Rahul Sharma" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">School / Institute Name</label>
                <input required type="text" value={formData.school} onChange={(e) => setFormData({...formData, school: e.target.value})} className="w-full bg-[#070514] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. St. Xavier Senior Secondary" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Mobile Number</label>
                <input required type="tel" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="w-full bg-[#070514] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-violet-500" placeholder="+91 98765 43210" />
              </div>
              
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-lg border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 rounded-lg bg-violet-600 text-white font-medium hover:bg-violet-500 transition-colors">
                  Continue
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
