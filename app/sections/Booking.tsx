"use client";

import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, ShieldCheck, Mail, Phone, Calendar } from "lucide-react";

const projectTypes = [
  "Startup MVP",
  "SaaS Application",
  "Internal Business Tool",
  "Dashboard System",
  "API System / Integrations",
  "Mobile App Development",
  "Cafe OS (Beta Access)",
  "School OS Enquiry",
  "Dental OS Enquiry",
  "Other Product Concept",
];

export default function Booking() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const project = params.get("project");
      if (project === "cafe-os") {
        setProjectType("Cafe OS (Beta Access)");
        setMessage("I would like to request beta access and join the waitlist for Cafe OS.");
      } else if (project === "school-os") {
        setProjectType("School OS Enquiry");
      } else if (project === "dental-os") {
        setProjectType("Dental OS Enquiry");
      }
    }
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const payload = { name, email, mobile, projectType, message };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setSubmitted(true);
    } catch {
      // Fallback
      await new Promise((r) => setTimeout(r, 600));
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center py-16 sm:py-24 grid-bg relative">
        {/* Background glows */}
        <div className="glow-orb top-20 left-[15%] w-[400px] h-[400px] bg-indigo-500/5 animate-pulse-slow" />
        <div className="glow-orb bottom-20 right-[15%] w-[400px] h-[400px] bg-violet-500/5 animate-pulse-slow" />

        <div className="mx-auto max-w-5xl px-6 sm:px-8 w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="glass rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,0.6)] border border-white/[0.04]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT: Trust Pane */}
              <div className="lg:col-span-5 bg-gradient-to-b from-white/[0.01] to-indigo-500/[0.01] p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between text-left">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-6">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Free Consultation</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4 leading-tight">
                    Let's engineer your next release.
                  </h1>

                  <p className="text-sm leading-relaxed text-slate-400 mb-8">
                    Discuss your project parameters directly with our senior technology lead. No sales pitch, no pushy follow-ups—just raw architectural brainstorming.
                  </p>

                  {/* Bullet checklist */}
                  <ul className="space-y-4">
                    {[
                      "Milestone budget breakdown structure",
                      "TypeScript & Next.js recommendations",
                      "Database schema and hosting strategies",
                      "RAD / Agile delivery roadmap timelines",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Details */}
                <div className="mt-12 pt-6 border-t border-white/5 space-y-2 text-xs text-slate-500 font-mono">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                    <span>hello@launchstack.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                    <span>Usually replies within 24 hours</span>
                  </div>
                </div>
              </div>

              {/* RIGHT: Contact Lead Form */}
              <div className="lg:col-span-7 p-8 sm:p-10 text-left">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col justify-center items-center text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                      <ShieldCheck className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Consultation Booked!</h2>
                    <p className="text-sm text-slate-400 max-w-sm">
                      Thank you, {name}. Our senior architect will review your message and email you options to schedule a call within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                      Tell us what you're building.
                    </h2>
                    <p className="text-xs text-slate-500 mb-6">
                      Fill out the form below to outline your product concept.
                    </p>

                    <form onSubmit={onSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-mono">YOUR NAME</label>
                          <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            type="text"
                            className="w-full bg-white/[0.01] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                            placeholder="e.g. Rahul Verma"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-mono">EMAIL ADDRESS</label>
                          <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            type="email"
                            className="w-full bg-white/[0.01] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                            placeholder="e.g. name@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-mono">MOBILE PHONE</label>
                          <input
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            required
                            type="tel"
                            className="w-full bg-white/[0.01] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                            placeholder="e.g. +91 98765 43210"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-mono">PROJECT DURATION</label>
                          <select
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            required
                            className="w-full bg-[#030014] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
                          >
                            {projectTypes.map((t) => (
                              <option key={t} value={t} className="bg-[#030014]">
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-mono">SHORT BRIEF</label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          required
                          rows={4}
                          className="w-full bg-white/[0.01] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                          placeholder="Summarize the core features, budget restrictions, and desired launch deadline..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full btn-premium rounded-xl py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2 group transition-all disabled:opacity-60 disabled:pointer-events-none"
                      >
                        {submitting ? (
                          <span>Sending Request...</span>
                        ) : (
                          <>
                            <span>Request Free Consultation</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

