"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Mail,
  Clock,
  Calendar,
  AlertCircle,
  Loader2,
} from "lucide-react";

const projectTypes = [
  "Startup MVP",
  "SaaS Application",
  "Internal Business Tool",
  "Dashboard System",
  "API System / Integrations",
  "Mobile App Development",
  "DentalOS Enquiry",
  "SchoolOS Enquiry",
  "UGC Video Ads (US E-Commerce)",
  "Other Product Concept",
];

function getInitialProjectType(projectParam: string | null): string {
  if (projectParam === "school-os") return "SchoolOS Enquiry";
  if (projectParam === "dental-os") return "DentalOS Enquiry";
  if (projectParam === "lumeflow" || projectParam === "creative" || projectParam === "ugc-ads") {
    return "UGC Video Ads (US E-Commerce)";
  }
  return projectTypes[0];
}

function BookingInner() {
  const searchParams = useSearchParams();
  const initialProjectType = getInitialProjectType(searchParams.get("project"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [projectType, setProjectType] = useState(initialProjectType);
  const [message, setMessage] = useState("");
  const [websiteHp, setWebsiteHp] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Please enter your full name (min 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    const digits = mobile.replace(/[^\d]/g, "");
    if (digits.length < 7 || digits.length > 15) {
      errs.mobile = "Please enter a valid phone or WhatsApp number.";
    }
    if (message.trim().length < 10) {
      errs.message = "Please provide a brief project summary (min 10 characters).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    if (!validateClient()) return;

    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          mobile: mobile.trim(),
          projectType,
          message: message.trim(),
          website_hp: websiteHp,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        details?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.details) setErrors(data.details);
        throw new Error(data.error || "Unable to save your booking request. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Failed to submit consultation request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-6 sm:px-8 w-full relative z-10">
      <div className="rounded-2xl overflow-hidden border border-[#C9A24D]/25 bg-[#111114] shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Trust Column */}
          <div className="lg:col-span-5 bg-[#0D0D10] p-8 sm:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between text-left">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/30 bg-[#18181C] px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider text-[#E5C883] mb-6">
                <Calendar className="w-3.5 h-3.5 text-[#C9A24D]" />
                <span>Engineering Consultation</span>
              </div>

              <h1
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F2EB] mb-4 leading-tight"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Scope Your Next Software Release
              </h1>

              <p className="text-sm leading-relaxed text-[#9C968B] mb-8">
                Discuss your architecture, product scope, and timeline directly with our engineering lead. Practical technical guidance without sales pressure.
              </p>

              <ul className="space-y-3.5">
                {[
                  "Milestone-based scope & delivery breakdown",
                  "Next.js, TypeScript & API architecture review",
                  "PostgreSQL / Supabase & MongoDB schema planning",
                  "Realistic engineering timelines and ownership terms",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-xs sm:text-sm text-[#F5F2EB]/90">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 space-y-2 text-xs text-[#9C968B] font-mono">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C9A24D] shrink-0" />
                <a href="mailto:official.launchstack@gmail.com" className="hover:text-[#F5F2EB] break-all">
                  official.launchstack@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C9A24D] shrink-0" />
                <span>Replies within 24 business hours</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-8 sm:p-10 text-left">
            {submitted ? (
              <div className="h-full flex flex-col justify-center items-center text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-semibold text-[#F5F2EB]">Consultation Request Saved</h2>
                <p className="text-sm text-[#9C968B] max-w-sm leading-relaxed">
                  Thank you, <strong className="text-[#F5F2EB]">{name}</strong>. Our engineering lead will review your brief and follow up within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="btn-outline-gold px-5 py-2.5 rounded-xl text-xs"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#F5F2EB] mb-1.5">
                  Tell us what you&apos;re building.
                </h2>
                <p className="text-xs text-[#9C968B] mb-6">
                  Outline your project goals and preferred contact details below.
                </p>

                {serverError && (
                  <div
                    role="alert"
                    className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{serverError}</span>
                  </div>
                )}

                <form onSubmit={onSubmit} className="space-y-4" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="booking-website-hp">Leave blank</label>
                    <input
                      id="booking-website-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteHp}
                      onChange={(e) => setWebsiteHp(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="booking-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        type="text"
                        className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9C968B]/50 focus:outline-none focus:border-[#C9A24D]"
                        placeholder="e.g. Rahul Verma"
                      />
                      {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="booking-email" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        type="email"
                        className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9C968B]/50 focus:outline-none focus:border-[#C9A24D]"
                        placeholder="e.g. name@company.com"
                      />
                      {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-mobile" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="booking-mobile"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                        type="tel"
                        className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9C968B]/50 focus:outline-none focus:border-[#C9A24D]"
                        placeholder="e.g. +91 98765 43210"
                      />
                      {errors.mobile && <p className="text-[11px] text-rose-400 mt-1">{errors.mobile}</p>}
                    </div>

                    <div>
                      <label htmlFor="booking-project-type" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                        Project Type *
                      </label>
                      <select
                        id="booking-project-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        required
                        className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      >
                        {projectTypes.map((t) => (
                          <option key={t} value={t} className="bg-[#09090B]">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-message" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                      Project Brief *
                    </label>
                    <textarea
                      id="booking-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={4}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9C968B]/50 focus:outline-none focus:border-[#C9A24D] resize-none"
                      placeholder="Summarize the core features, target timeline, and technical constraints..."
                    />
                    {errors.message && <p className="text-[11px] text-rose-400 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-gold rounded-xl py-3.5 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Consultation</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Booking() {
  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center py-16 sm:py-24 atelier-grid">
        <Suspense fallback={<div className="mx-auto text-[#9C968B] text-sm">Loading booking form...</div>}>
          <BookingInner />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
