"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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
  Stethoscope,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

export default function DentalOSClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Professional Practice");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    clinic: "",
    website_hp: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const openForm = (plan: string) => {
    setSelectedPlan(plan);
    setErrorMsg(null);
    setSubmittedWhatsappUrl(null);
    setIsModalOpen(true);
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          mobile: formData.mobile.trim(),
          projectType: `DentalOS Trial — ${selectedPlan}`,
          message: `Clinic Name: ${formData.clinic.trim()}\nSelected Plan: ${selectedPlan}\nRequested via DentalOS product page.`,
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
        throw new Error(firstDetail || data.error || "Unable to save your demo request. Please try again.");
      }

      const text = `Hello LaunchStack!\nI would like to request a demo of DentalOS.\n\n*Doctor/Admin Name:* ${formData.name.trim()}\n*Clinic Name:* ${formData.clinic.trim()}\n*Email:* ${formData.email.trim()}\n*Contact Mobile:* ${formData.mobile.trim()}\n*Selected Plan Interest:* ${selectedPlan}`;
      const url = `https://wa.me/918950817515?text=${encodeURIComponent(text)}`;
      setSubmittedWhatsappUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit demo request.");
    } finally {
      setSubmitting(false);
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
                <span>LaunchStack DentalOS &bull; Production Ready</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] mb-6 leading-[1.08]"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Dental Practice Management Built for Modern Clinics
              </h1>

              <p className="text-base sm:text-lg text-[#9C968B] mb-8 leading-relaxed">
                Unified clinic software to manage patient records, doctor chair schedules, tooth-wise treatment charting, role-scoped staff permissions, and itemized billing.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
                <Link
                  href="/contact?product=dental-os"
                  className="btn-gold px-7 py-3.5 rounded-xl text-sm inline-flex justify-center items-center gap-2"
                >
                  <span>Request Live Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openForm("Free 14-Day Trial")}
                  className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm inline-flex justify-center items-center gap-2"
                >
                  <span>Start 14-Day Trial</span>
                  <ExternalLink className="w-4 h-4 text-[#C9A24D]" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-6 text-xs text-[#F5F2EB]/90">
                {[
                  "Tooth-Wise Charting",
                  "Patient History Ledgers",
                  "Doctor-Wise Schedules",
                  "Itemized Invoicing",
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
              <div className="device-tilt-right rounded-2xl overflow-hidden border border-[#C9A24D]/30 shadow-2xl bg-[#111114]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181C] border-b border-white/10">
                  <span className="text-[10px] font-mono text-[#9C968B]">
                    dentalos.launchstack.in &bull; Clinic Console
                  </span>
                  <span className="text-[10px] font-mono text-[#C9A24D]">Verified Interface</span>
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#09090B]">
                  <Image
                    src="/Dashboard.png"
                    alt="DentalOS Clinic Dashboard"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <div className="p-4 bg-[#111114] border-t border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-[#C9A24D]" />
                    <span className="font-semibold text-[#F5F2EB]">DentalOS Practice Hub</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25">
                    Active Build
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-20 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Feature Architecture
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Built Around Clinical &amp; Front-Desk Workflows
              </h2>
              <p className="text-[#9C968B] text-sm">
                Core capabilities designed to replace disconnected paper registers and spreadsheets.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
              {[
                {
                  icon: Users,
                  title: "Patient Record Management",
                  desc: "Centralized intake data, contact numbers, emergency details, medical notes, visit history, and treatment timelines.",
                },
                {
                  icon: Calendar,
                  title: "Smart Appointment Scheduling",
                  desc: "Doctor-wise calendar views with appointment status tracking (scheduled, confirmed, in-chair, completed) and quick rescheduling.",
                },
                {
                  icon: Activity,
                  title: "Tooth-Wise Treatment Charting",
                  desc: "Record procedures per tooth (root canals, crowns, extractions, scaling), diagnosis notes, and estimated costs.",
                },
                {
                  icon: CreditCard,
                  title: "Itemized Invoicing & Billing",
                  desc: "Generate clinic invoices, record partial payments and discounts, and maintain clear outstanding patient due ledgers.",
                },
                {
                  icon: MessageSquare,
                  title: "Patient Reminder Workflows",
                  desc: "Send appointment confirmations and follow-up reminders via WhatsApp and SMS integrations to reduce no-shows.",
                },
                {
                  icon: ShieldCheck,
                  title: "Role-Based Staff Access",
                  desc: "Scoped logins for clinic admins, doctors, and front-desk receptionists so staff access only permitted workflows.",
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

        {/* Interface Tour */}
        <section id="tour" className="py-20 bg-[#09090B] border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Interface Tour
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-3"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Clean UI Built for Busy Reception Desks
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
              {[
                {
                  title: "Daily Practice Dashboard",
                  desc: "Appointments, doctor schedules, daily patient visits, and revenue overview.",
                  img: "/Dashboard.png",
                },
                {
                  title: "Patient Profile Card",
                  desc: "Ongoing treatment plans, past clinical notes, and billing ledger.",
                  img: "/patients.png",
                },
                {
                  title: "Appointment Calendar",
                  desc: "Schedule grid coordinating chair bookings across doctors.",
                  img: "/appointments.png",
                },
                {
                  title: "Staff Roles & Access",
                  desc: "Doctor assignments, receptionist permissions, and clinic settings.",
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

        {/* Clinical Workflow Feature Block */}
        <section className="py-20 bg-[#0D0D10] border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D]">
                Purpose-Built Design
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB]"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Designed for Doctors. Fast for Receptionists.
              </h2>
              <p className="text-sm text-[#9C968B] leading-relaxed">
                DentalOS eliminates generic ERP bloat and organizes every workflow around dental practice speed—from intake to charting and itemized receipts.
              </p>
              <div className="space-y-3 pt-1">
                {[
                  "Centralized digital patient records replacing paper folders",
                  "WhatsApp and SMS reminder workflows to minimize chair no-shows",
                  "Itemized treatment billing with clear balance-due tracking",
                  "Role-based access controls protecting clinical edits",
                  "CSV/Excel clinic report exports for practice accounting",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#F5F2EB]/90">
                    <Check className="w-4 h-4 text-[#C9A24D] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#C9A24D]/25 aspect-[4/3] bg-[#111114]">
                <Image
                  src="/dentist.png"
                  alt="Dental clinic practice environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent opacity-75" />
                <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-[#09090B]/85 backdrop-blur-md border border-white/10 p-4">
                  <p className="text-xs font-semibold text-[#F5F2EB]">Full Clinic Operations in One Screen</p>
                  <p className="text-[11px] text-[#9C968B] mt-0.5">
                    Manage patient timelines, chair queues, and itemized invoices without switching apps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 bg-[#09090B] border-t border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-left max-w-2xl mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
                Clinic Plans
              </p>
              <h2
                className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-2"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                Simple, Transparent Pricing
              </h2>
              <p className="text-sm text-[#9C968B]">
                Predictable monthly licensing with onboarding walkthroughs included.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 items-stretch text-left">
              <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB] mb-1">Starter Clinic</h3>
                  <p className="text-xs text-[#9C968B] mb-6">For single-chair &amp; solo practices</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-semibold text-[#E5C883]">&#8377;999</span>
                    <span className="text-xs text-[#9C968B] font-mono">/ month</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-xs text-[#F5F2EB]/90">
                    {[
                      "Up to 3 Staff Accounts",
                      "Unlimited Patient Records",
                      "Appointment Scheduling & Calendar",
                      "Patient Treatment Notes",
                      "Standard Email Support",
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
                  onClick={() => openForm("Starter Clinic (₹999/mo)")}
                  className="w-full btn-outline-gold py-3 rounded-xl text-xs"
                >
                  Start Free 14-Day Trial
                </button>
              </div>

              <div className="rounded-2xl border border-[#C9A24D]/55 bg-[#111114] p-8 flex flex-col justify-between relative">
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#C9A24D] text-[#09090B] text-[10px] font-bold uppercase tracking-widest py-0.5 px-3 rounded-full">
                  Most Popular
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB] mb-1">Professional Practice</h3>
                  <p className="text-xs text-[#9C968B] mb-6">For growing multi-doctor clinics</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-semibold text-[#E5C883]">&#8377;1,999</span>
                    <span className="text-xs text-[#9C968B] font-mono">/ month</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-xs text-[#F5F2EB]/90">
                    {[
                      "Unlimited Staff Accounts",
                      "Full Tooth-Wise Charting System",
                      "Invoicing & Due Payment Tracking",
                      "WhatsApp & SMS Reminder Engine",
                      "Revenue & Daily Analytics",
                      "Priority Onboarding & Support",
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
                  onClick={() => openForm("Professional Practice (₹1,999/mo)")}
                  className="w-full btn-gold py-3 rounded-xl text-xs"
                >
                  Start Free 14-Day Trial
                </button>
              </div>

              <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F2EB] mb-1">Multi-Clinic Enterprise</h3>
                  <p className="text-xs text-[#9C968B] mb-6">For dental chains and hospital networks</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-semibold text-[#F5F2EB]">Custom</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-xs text-[#F5F2EB]/90">
                    {[
                      "Multi-Branch Clinic Network Management",
                      "Custom Database & Data Migration",
                      "Custom Role Configurations & Auditing",
                      "Dedicated Clinic Account Manager",
                      "Custom SLA & Hands-On Training",
                    ].map((li) => (
                      <li key={li} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#C9A24D] shrink-0" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact?product=dental-os"
                  className="w-full btn-outline-gold py-3 rounded-xl text-xs text-center"
                >
                  Contact for Enterprise
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Persisted Trial Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="bg-[#111114] border border-[#C9A24D]/30 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-[#F5F2EB]">Request DentalOS Trial</h3>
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
                  <span>Your DentalOS trial request has been saved. Continue on WhatsApp or close this window.</span>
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
                  Selected plan: <span className="text-[#E5C883] font-semibold">{selectedPlan}</span>. Your details are saved before opening WhatsApp.
                </p>

                {errorMsg && (
                  <div role="alert" className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleDemoSubmit} className="space-y-4">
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
                    <label htmlFor="dental-name" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      Doctor / Admin Name
                    </label>
                    <input
                      id="dental-name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      placeholder="Dr. Ananya Sharma"
                    />
                  </div>
                  <div>
                    <label htmlFor="dental-clinic" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      Clinic Name
                    </label>
                    <input
                      id="dental-clinic"
                      required
                      type="text"
                      value={formData.clinic}
                      onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      placeholder="Apex Dental Care"
                    />
                  </div>
                  <div>
                    <label htmlFor="dental-email" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      Email Address
                    </label>
                    <input
                      id="dental-email"
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                      placeholder="clinic@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="dental-mobile" className="block text-xs font-mono uppercase text-[#9C968B] mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="dental-mobile"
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
                      disabled={submitting}
                      className="flex-1 py-2.5 rounded-xl btn-gold text-xs inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <span>Save &amp; Continue &rarr;</span>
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
