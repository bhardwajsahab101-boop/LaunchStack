"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  ShieldCheck,
  Clock,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

interface FormDataState {
  name: string;
  email: string;
  company: string;
  website: string;
  category: string;
  package_interest: string;
  budget: string;
  project_details: string;
  website_hp: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  website?: string;
  project_details?: string;
}

function getInitialContactState(
  product: string | null,
  service: string | null,
  pkg: string | null
): FormDataState {
  if (product === "dental-os") {
    return {
      name: "",
      email: "",
      company: "",
      website: "",
      category: "Other DTC Product",
      package_interest: "DentalOS Clinic Demo",
      budget: "SaaS Deployment",
      project_details: "I am interested in scheduling a live walkthrough of DentalOS for our dental practice.",
      website_hp: "",
    };
  }
  if (product === "school-os") {
    return {
      name: "",
      email: "",
      company: "",
      website: "",
      category: "Other DTC Product",
      package_interest: "SchoolOS Campus Demo",
      budget: "SaaS Deployment",
      project_details: "I am interested in scheduling a live walkthrough of SchoolOS for our educational institution.",
      website_hp: "",
    };
  }
  if (service === "lumeflow-creative") {
    return {
      name: "",
      email: "",
      company: "",
      website: "",
      category: "Skincare",
      package_interest: pkg || "UGC Starter Pack ($200)",
      budget: "$200 Starter Pack",
      project_details: "I would like to produce creator-style video ads for our e-commerce store.",
      website_hp: "",
    };
  }
  if (service) {
    return {
      name: "",
      email: "",
      company: "",
      website: "",
      category: "Other DTC Product",
      package_interest: service,
      budget: "Custom Scope",
      project_details: `I would like to discuss ${service} for our team.`,
      website_hp: "",
    };
  }
  return {
    name: "",
    email: "",
    company: "",
    website: "",
    category: "Skincare",
    package_interest: "DentalOS Clinic Demo",
    budget: "$200 Starter Pack",
    project_details: "",
    website_hp: "",
  };
}

interface ContactClientProps {
  initialProduct?: string | null;
  initialService?: string | null;
  initialPackage?: string | null;
}

function ContactFormInner({
  initialProduct = null,
  initialService = null,
  initialPackage = null,
}: ContactClientProps) {
  const [formData, setFormData] = useState<FormDataState>(() =>
    getInitialContactState(initialProduct, initialService, initialPackage)
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedLeadId, setSavedLeadId] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Please provide your full name (at least 2 characters).";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please provide a valid work email address.";
    }
    if (!formData.company.trim() || formData.company.trim().length < 2) {
      errs.company = "Please provide your company, clinic, or brand name.";
    }
    if (!formData.website.trim() || !formData.website.includes(".") || formData.website.trim().length < 4) {
      errs.website = "Please provide a valid website or store link (e.g. brand.com).";
    }
    if (!formData.project_details.trim() || formData.project_details.trim().length < 15) {
      errs.project_details = "Please share a few details regarding your requirements (at least 15 characters).";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateForm()) return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          website: formData.website.trim(),
          category: formData.category,
          package_interest: formData.package_interest,
          budget: formData.budget,
          project_details: formData.project_details.trim(),
          website_hp: formData.website_hp,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        leadId?: string;
        error?: string;
        details?: FormErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.details) setErrors(data.details);
        throw new Error(data.error || "Unable to submit your inquiry. Please try again.");
      }

      setSavedLeadId(data.leadId || "SUBMITTED");
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "An unexpected server error occurred.");
      setStatus("error");
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-12 items-start text-left">
      <div className="lg:col-span-5 space-y-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
            Direct Inquiries
          </p>
          <h1
            className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-4"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Let&apos;s Discuss Your Project
          </h1>
          <p className="text-[#9C968B] text-sm leading-relaxed">
            Whether you are deploying <strong className="text-[#F5F2EB]">DentalOS</strong>, implementing{" "}
            <strong className="text-[#F5F2EB]">SchoolOS</strong>, scoping custom software, or ordering{" "}
            <strong className="text-[#F5F2EB]">UGC video ads</strong>, share your project parameters below.
          </p>
        </div>

        <div className="space-y-3.5">
          <div className="p-4 rounded-2xl bg-[#111114] border border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-[#9C968B] uppercase">Primary Email</p>
                <p className="text-xs sm:text-sm font-semibold text-[#F5F2EB] truncate">
                  official.launchstack@gmail.com
                </p>
              </div>
            </div>
            <a
              href="mailto:official.launchstack@gmail.com"
              className="text-xs text-[#C9A24D] hover:text-[#E5C883] font-medium shrink-0"
            >
              Email &rarr;
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-[#111114] border border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-[#9C968B] uppercase">Response Window</p>
                <p className="text-xs sm:text-sm font-semibold text-[#F5F2EB]">Within 24 Business Hours</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#111114] border border-[#C9A24D]/30 space-y-2">
          <div className="flex items-center gap-2 text-[#C9A24D] text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LumeFlow Creative by LaunchStack &bull; UGC Starter ($200)</span>
          </div>
          <p className="text-xs text-[#9C968B] leading-relaxed">
            Need 5 creator-style video ads in 48–72 hours? Use our dedicated{" "}
            <Link href="/ugc-ads#brief-form" className="text-[#E5C883] underline">
              LumeFlow Creative by LaunchStack Brief
            </Link>
            .
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#111114] border border-white/[0.06] text-xs text-[#9C968B] flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#C9A24D] shrink-0" />
          <span>Your inquiry is stored securely and never shared with third parties.</span>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#111114] p-6 sm:p-10 shadow-2xl">
          {status === "success" ? (
            <div className="text-center py-8 space-y-5">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-[#F5F2EB] mb-2">Inquiry Submitted</h2>
                <p className="text-[#9C968B] text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#F5F2EB]">{formData.name}</strong>. Your inquiry has been saved. Our team will respond within 24 business hours.
                </p>
              </div>

              {savedLeadId && (
                <div className="p-3.5 rounded-xl bg-[#09090B] border border-white/10 max-w-sm mx-auto text-xs font-mono text-[#9C968B]">
                  Reference ID: <code className="text-[#E5C883]">{savedLeadId}</code>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setSavedLeadId(null);
                  }}
                  className="btn-outline-gold px-5 py-2.5 rounded-xl text-xs"
                >
                  Submit Another Inquiry
                </button>
                <Link href="/products" className="btn-gold px-5 py-2.5 rounded-xl text-xs">
                  Browse Software Products
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="border-b border-white/10 pb-4 mb-5">
                <h2 className="text-xl font-semibold text-[#F5F2EB] mb-1">Project &amp; Demo Inquiry</h2>
                <p className="text-xs text-[#9C968B]">
                  Complete the fields below and select your area of interest.
                </p>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_hp">Leave this field blank</label>
                <input
                  id="website_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website_hp}
                  onChange={(e) => setFormData({ ...formData, website_hp: e.target.value })}
                />
              </div>

              {serverError && (
                <div role="alert" className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                    placeholder="e.g. Sarah Jenkins"
                  />
                  {errors.name && <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                    placeholder="sarah@yourbrand.com"
                  />
                  {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                    Brand / Institution Name *
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                    placeholder="Clinic / School / Store Name"
                  />
                  {errors.company && <p className="text-[11px] text-rose-400 mt-1">{errors.company}</p>}
                </div>

                <div>
                  <label htmlFor="contact-website" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                    Website or Product Link *
                  </label>
                  <input
                    id="contact-website"
                    type="text"
                    required
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                    placeholder="https://yourstore.com"
                  />
                  {errors.website && <p className="text-[11px] text-rose-400 mt-1">{errors.website}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-package" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                    Project / Product Interest
                  </label>
                  <select
                    id="contact-package"
                    value={formData.package_interest}
                    onChange={(e) => setFormData({ ...formData, package_interest: e.target.value })}
                    className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                  >
                    <option value="DentalOS Clinic Demo">DentalOS — Clinic Management ERP</option>
                    <option value="SchoolOS Campus Demo">SchoolOS — Institutional Admin Node</option>
                    <option value="UGC Starter Pack ($200)">LumeFlow Creative by LaunchStack — UGC Starter ($200)</option>
                    <option value="Custom Software Development">Custom Software / MVP Development</option>
                    <option value="Other Partnership Inquiry">General Inquiry / Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-category" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                    Category Focus
                  </label>
                  <select
                    id="contact-category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#09090B] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                  >
                    <option value="Skincare">Skincare &amp; Derm</option>
                    <option value="Makeup">Makeup &amp; Cosmetics</option>
                    <option value="Pet Products">Pet Supplies &amp; Toys</option>
                    <option value="Cosmetics">Wellness &amp; Health</option>
                    <option value="Other DTC Product">SaaS / Custom Software / Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-details" className="block text-xs font-mono uppercase text-[#9C968B] mb-1.5">
                  Project Requirements &amp; Goals *
                </label>
                <textarea
                  id="contact-details"
                  required
                  rows={4}
                  value={formData.project_details}
                  onChange={(e) => setFormData({ ...formData, project_details: e.target.value })}
                  className="w-full bg-[#09090B] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#F5F2EB] focus:outline-none focus:border-[#C9A24D]"
                  placeholder="Share your clinic size, school requirements, custom software scope, or UGC creative goals..."
                />
                {errors.project_details && (
                  <p className="text-[11px] text-rose-400 mt-1">{errors.project_details}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full btn-gold py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Inquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ContactClient({
  initialProduct = null,
  initialService = null,
  initialPackage = null,
}: ContactClientProps) {
  return (
    <div className="bg-[#09090B] text-[#F5F2EB] min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-28 max-w-7xl mx-auto px-6 sm:px-8">
          <ContactFormInner
            initialProduct={initialProduct}
            initialService={initialService}
            initialPackage={initialPackage}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
