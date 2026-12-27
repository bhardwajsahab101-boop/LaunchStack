"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Check,
  Users,
  Calendar,
  CreditCard,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  GraduationCap,
  Building2,
  FileCheck2,
  Smartphone,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

export default function SchoolOSClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Standard K-12 Campus Plan");
  const [formData, setFormData] = useState({ name: "", mobile: "", school: "", website_hp: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const openForm = (plan: string) => {
    setSelectedPlan(plan);
    setErrorMsg(null);
    setSubmittedWhatsappUrl(null);
    setIsModalOpen(true);
  };

  const handleTrialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/school-os/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          school: formData.school.trim(),
          mobile: formData.mobile.trim(),
          plan: selectedPlan,
          website_hp: formData.website_hp,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        details?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        const firstDetail = data.details ? Object.values(data.details)[0] : undefined;
        throw new Error(firstDetail || data.error || "Unable to save your SchoolOS demo request. Please try again.");
      }

      const text = `Hello LaunchStack!\nI would like to request a demo of SchoolOS.\n\n*Administrator Name:* ${formData.name.trim()}\n*School/Institution:* ${formData.school.trim()}\n*Mobile Number:* ${formData.mobile.trim()}\n*Selected Plan Interest:* ${selectedPlan}`;
      const url = `https://wa.me/918950817515?text=${encodeURIComponent(text)}`;
      setSubmittedWhatsappUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to save trial request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-24 max-w-7xl mx-auto px-6 sm:px-8 atelier-grid">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 mb-5 px-3.5 py-1.5 rounded-full bg-[#111114] border border-[#C9A24D]/30 text-[#E5C883] text-xs font-mono uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>LaunchStack SchoolOS &bull; Production Ready</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] mb-6 leading-[1.08]"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Modern School Operations &amp; Administration Node
              </h1>

              <p className="text-base sm:text-lg text-[#9C968B] mb-8 leading-relaxed">
                A unified institutional operating system for K-12 schools and academies. Organize student rosters, daily attendance roll-calls, tuition fee ledgers, and parent portal communication.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
                <Link
                  href="/contact?product=school-os"
                  className="btn-gold px-7 py-3.5 rounded-xl text-sm inline-flex justify-center items-center gap-2"
                >
                  <span>Request Institution Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openForm("Campus Trial Request")}
                  className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm inline-flex justify-center items-center gap-2"
                >
                  <span>Schedule Walkthrough</span>
                  <ExternalLink className="w-4 h-4 text-[#C9A24D]" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-6 text-xs text-[#F5F2EB]/90">
                {[
                  "Student Directory",
                  "Parent Portal",
                  "Teacher Roll-Call",
                  "Tuition Ledgers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A24D] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Perspective Mockup */}
            <div className="lg:col-span-6 perspective-stage">
              <div className="device-tilt-left rounded-2xl overflow-hidden border border-[#C9A24D]/30 shadow-2xl bg-[#111114]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181C] border-b border-white/10">
                  <span className="text-[10px] font-mono text-[#9C968B]">
                    schoolos.launchstack.in &bull; Admin Console
                  </span>
                  <span className="text-[10px] font-mono text-[#C9A24D]">Verified Interface</span>
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#09090B]">
                  <Image
                    src="/school_admin.png"
                    alt="SchoolOS Administration Console"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <div className="p-4 bg-[#111114] border-t border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#C9A24D]" />
                    <span className="font-semibold text-[#F5F2EB]">SchoolOS Institutional Node</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25">
                    Active Build
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Verified Capabilities
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Built Around Institutional Administration
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
              {[
                {
                  icon: Users,
                  title: "Student Roster & Directory",
                  desc: "Unified student profiles with academic history, roll numbers, guardian contacts, and fee ledgers.",
                },
                {
                  icon: Smartphone,
                  title: "Dedicated Parent Portal",
                  desc: "Phone-authenticated parent access for daily attendance updates, notices, report cards, and fee receipts.",
                },
                {
                  icon: Calendar,
                  title: "Attendance & Roll-Call Logs",
                  desc: "Daily classroom roll-calls by grade and section with automated absent notification triggers.",
                },
                {
                  icon: CreditCard,
                  title: "Tuition Invoices & Ledgers",
                  desc: "Term fee structuring, payment receipts, sibling adjustments, and transparent due tracking.",
                },
                {
                  icon: FileCheck2,
                  title: "Report Cards & Results",
                  desc: "Enter exam marks, compute grading curves, and issue digitally verifiable student report cards.",
                },
                {
                  icon: ShieldCheck,
                  title: "Multi-Role Staff Access",
                  desc: "Scoped permissions for principals, teachers, registrars, and account cashiers.",
                },
              ].map((f) => {
                const FIcon = f.icon;
                return (
                  <div key={f.title} className="surface-card surface-card-hover rounded-2xl p-6">
                    <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center mb-4">
                      <FIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#F5F2EB] mb-2">{f.title}</h3>
                    <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interface Screenshot Tour */}
        <section id="tour" className="py-20 bg-[#09090B] border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Interface Screenshot Tour
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Administrator &amp; Campus Workflow Views
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
              {[
                {
                  title: "Campus Control Center",
                  desc: "Enrollment overview, daily attendance roll, and fee collection metrics.",
                  img: "/school_admin.png",
                },
                {
                  title: "Operations Dashboard",
                  desc: "Live campus metrics, recent activity logs, and daily notices.",
                  img: "/Dashboard.png",
                },
                {
                  title: "Timetables & Schedules",
                  desc: "Section scheduling and teacher period coordination.",
                  img: "/appointments.png",
                },
                {
                  title: "Faculty Permissions",
                  desc: "Role-scoped access for teachers, cashiers, and principals.",
                  img: "/Staff managment.png",
                },
              ].map((shot) => (
                <div
                  key={shot.title}
                  className="surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 w-full bg-[#111114] border-b border-white/[0.08]">
                    <Image
                      src={shot.img}
                      alt={shot.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-semibold text-[#F5F2EB] mb-1.5">{shot.title}</h3>
                    <p className="text-xs text-[#9C968B] leading-relaxed">{shot.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stakeholder Benefits */}
        <section className="py-20 bg-[#0D0D10] border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Stakeholder Workflow
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB]"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Designed for Administrators, Teachers &amp; Parents
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 text-left">
              {[
                {
                  icon: Building2,
                  title: "For Administrators",
                  points: [
                    "Real-time institutional visibility into attendance and fee collections.",
                    "Eliminate manual paper registers and fragmented spreadsheets.",
                    "Instant ledger audits and balance-due reconciliations.",
                  ],
                },
                {
                  icon: GraduationCap,
                  title: "For Teachers",
                  points: [
                    "Mark classroom roll-calls quickly on phone or tablet.",
                    "Immediate access to class schedules and student emergency contacts.",
                    "Submit term exam grades without manual average recalculation.",
                  ],
                },
                {
                  icon: Smartphone,
                  title: "For Parents",
                  points: [
                    "Phone-based portal login without complex username recovery.",
                    "Timely confirmation of daily attendance and absence alerts.",
                    "Download official fee receipts and digital report cards.",
                  ],
                },
              ].map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="surface-card rounded-2xl p-7">
                    <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#F5F2EB] mb-4">{group.title}</h3>
                    <ul className="space-y-3 text-xs sm:text-sm text-[#9C968B]">
                      {group.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#C9A24D] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 bg-[#09090B] border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Campus Licensing
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-2"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Flexible Plans for Educational Institutions
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 items-stretch text-left">
              <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB] mb-1">Preschool &amp; Academy</h3>
                  <p className="text-xs text-[#9C968B] mb-6">For learning centers &amp; small schools</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-semibold text-[#E5C883]">&#8377;999</span>
                    <span className="text-xs text-[#9C968B] font-mono">/ month</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-xs text-[#F5F2EB]/90">
                    {[
                      "Up to 150 Active Students",
                      "Student Directory & Records",
                      "Attendance Roll-Call",
                      "Basic Fee Ledger & Receipts",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#C9A24D] shrink-0" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openForm("Preschool & Academy Plan")}
                  className="w-full btn-outline-gold py-3 rounded-xl text-xs"
                >
                  Request Free Walkthrough
                </button>
              </div>

              <div className="rounded-2xl border border-[#C9A24D]/55 bg-[#111114] p-8 flex flex-col justify-between relative">
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#C9A24D] text-[#09090B] text-[10px] font-bold uppercase tracking-widest py-0.5 px-3 rounded-full">
                  Recommended
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB] mb-1">Standard K-12 Campus</h3>
                  <p className="text-xs text-[#9C968B] mb-6">For primary and secondary schools</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-semibold text-[#E5C883]">&#8377;2,499</span>
                    <span className="text-xs text-[#9C968B] font-mono">/ month</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-xs text-[#F5F2EB]/90">
                    {[
                      "Up to 800 Active Students",
                      "Dedicated Parent Portal Access",
                      "Teacher Attendance & Scheduling",
                      "Report Card Generation & Verification",
                      "Multi-Role Staff Security",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#C9A24D] shrink-0" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openForm("Standard K-12 Campus Plan")}
                  className="w-full btn-gold py-3 rounded-xl text-xs"
                >
                  Request Free Walkthrough
                </button>
              </div>

              <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB] mb-1">Multi-School Group</h3>
                  <p className="text-xs text-[#9C968B] mb-6">For educational trusts &amp; networks</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-semibold text-[#F5F2EB]">Custom</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-xs text-[#F5F2EB]/90">
                    {[
                      "Multi-Campus Superadmin Console",
                      "Student Data Migration Assistance",
                      "Custom SMS/WhatsApp Gateway Setup",
                      "Dedicated Account Manager & Training",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#C9A24D] shrink-0" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact?product=school-os"
                  className="w-full btn-outline-gold py-3 rounded-xl text-xs text-center"
                >
                  Contact for Enterprise
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Persisted Demo Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="bg-[#111114] border border-[#C9A24D]/30 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-[#F5F2EB]">Request SchoolOS Demo</h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setIsModalOpen(false)}
                className="text-[#9C968B] hover:text-[#F5F2EB] p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submittedWhatsappUrl ? (
              <div className="space-y-4 py-2">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>Your SchoolOS walkthrough request has been saved. Continue on WhatsApp or close this window.</span>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl border border-white/10 text-xs text-[#9C968B]"
                  >
                    Close
                  </button>
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl btn-gold text-xs text-center"
                  >
                    Open WhatsApp &rarr;
                  </a>
                </div>
              </div>
            ) : (
              <>
                <p className="text-xs text-[#9C968B] mb-5">
                  Selected plan: <span className="text-[#E5C883] font-semibold">{selectedPlan}</span>. Your institution request is saved before opening WhatsApp.
                </p>

                {errorMsg && (
                  <div role="alert" className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleTrialSubmit} className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website_hp}
                      onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="school-admin-name" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      Administrator / Principal Name
                    </label>
                    <input
                      id="school-admin-name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      placeholder="Principal Sharma"
                    />
                  </div>
                  <div>
                    <label htmlFor="school-name" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      School / Institution Name
                    </label>
                    <input
                      id="school-name"
                      required
                      type="text"
                      value={formData.school}
                      onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      placeholder="Green Valley Academy"
                    />
                  </div>
                  <div>
                    <label htmlFor="school-mobile" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="school-mobile"
                      required
                      type="tel"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-2.5 rounded-xl border border-white/10 text-[#9C968B] text-xs font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-2.5 rounded-xl btn-gold text-xs inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Schedule Demo &rarr;</span>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
