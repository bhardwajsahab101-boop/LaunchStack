"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Stethoscope,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Server,
  Lock,
  Activity,
  ExternalLink,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

const activeProducts = [
  {
    id: "dental-os",
    name: "DentalOS",
    category: "Dental Clinic ERP & Practice Management",
    status: "Production Ready",
    tagline: "Streamlining patient appointments, tooth-wise clinical charting, and clinic billing workflows.",
    targetUsers: "Dental Clinics, Multi-Chair Practices, Orthodontists, and Dental Practice Networks",
    problem:
      "Dental clinics frequently rely on fragmented paper charts, missed reminders, disjointed treatment notes, and manual front-desk invoicing.",
    solution:
      "DentalOS unifies patient records, doctor-wise calendars, tooth-level treatment charting, role-scoped staff permissions, and itemized billing ledgers into one web platform.",
    verifiedFeatures: [
      "Patient Directory & Clinical History Profiles",
      "Appointment Calendar & Chair Booking Queues",
      "Tooth-Level Clinical Treatment Charting",
      "Multi-Role Staff Access (Doctors, Receptionists, Admins)",
      "Automated WhatsApp & SMS Appointment Reminders",
      "Itemized Treatment Billing & Due Payment Ledgers",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    screenshots: [
      { src: "/Dashboard.png", title: "Practice Dashboard", desc: "Daily appointment schedule and revenue stats." },
      { src: "/patients.png", title: "Patient Profiles", desc: "Treatment history and billing records." },
      { src: "/appointments.png", title: "Appointment Calendar", desc: "Doctor-wise schedule management." },
    ],
    primaryHref: "/dental-os",
    demoHref: "/contact?product=dental-os",
    icon: Stethoscope,
  },
  {
    id: "school-os",
    name: "SchoolOS",
    category: "Educational Administration Node & K-12 ERP",
    status: "Production Ready",
    tagline: "Modernizing school operations, student enrollment, parent communication, and fee ledgers.",
    targetUsers: "Schools, Preschools, Academies, and Multi-Campus Networks",
    problem:
      "Educational administrators face manual record-keeping, error-prone attendance logs, fee reconciliation delays, and disconnected parent communication.",
    solution:
      "SchoolOS centralizes student enrollment, daily attendance roll-calls, tuition fee ledgers, report cards, staff rosters, and a phone-based parent portal.",
    verifiedFeatures: [
      "Centralized Student Roster & Grade Directory",
      "Dedicated Parent Portal with Phone-Based Login",
      "Teacher Accounts & Classroom Roll-Call Logs",
      "Term Fee Structuring & Payment Receipts",
      "Daily Attendance & Absentee Alert Triggers",
      "Academic Results & Digital Report Cards",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Supabase"],
    screenshots: [
      { src: "/school_admin.png", title: "Institutional Control Center", desc: "Enrollment, attendance roll, and fee metrics." },
      { src: "/Dashboard.png", title: "Operations Console", desc: "Live records and administrative activity." },
      { src: "/appointments.png", title: "Schedules & Timetables", desc: "Teacher and section period coordination." },
    ],
    primaryHref: "/school-os",
    demoHref: "/contact?product=school-os",
    icon: GraduationCap,
  },
];

export default function ProductsClient() {
  return (
    <div className="bg-[#09090B] text-[#F5F2EB] min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative pt-16 pb-14 lg:pt-24 lg:pb-20 max-w-7xl mx-auto px-6 sm:px-8 text-left atelier-grid">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A24D] mb-4">
            Software Products Portfolio
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] mb-6 leading-[1.08] max-w-4xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Vertical SaaS Platforms Engineered for Daily Operations
          </h1>
          <p className="text-base sm:text-lg text-[#9C968B] max-w-2xl leading-relaxed">
            LaunchStack conceives, engineers, and maintains vertical operating software built around verified workflows without unnecessary bloat.
          </p>
        </section>

        <section className="py-16 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
            {activeProducts.map((product) => {
              const Icon = product.icon;
              return (
                <div
                  key={product.id}
                  id={product.id}
                  className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-10 lg:p-12"
                >
                  <div className="grid lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-6 text-left">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-[#C9A24D]/30 bg-[#18181C] text-[#E5C883]">
                          <Icon className="w-3.5 h-3.5 text-[#C9A24D]" />
                          {product.category}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                          <CheckCircle2 className="w-3 h-3" />
                          {product.status}
                        </span>
                      </div>

                      <h2 className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] mb-2">
                        {product.name}
                      </h2>
                      <p className="text-sm sm:text-base text-[#E5C883] font-medium mb-6">
                        {product.tagline}
                      </p>

                      <div className="space-y-3.5 mb-7">
                        <div className="p-4 rounded-xl bg-[#09090B] border border-white/[0.07]">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#C9A24D] block mb-1">
                            Target Users
                          </span>
                          <p className="text-xs sm:text-sm text-[#F5F2EB]/90">{product.targetUsers}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-[#09090B] border border-white/[0.07]">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9C968B] block mb-1">
                            Operational Friction
                          </span>
                          <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{product.problem}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-[#09090B] border border-white/[0.07]">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#C9A24D] block mb-1">
                            How {product.name} Solves It
                          </span>
                          <p className="text-xs sm:text-sm text-[#F5F2EB]/90 leading-relaxed">{product.solution}</p>
                        </div>
                      </div>

                      <ul className="grid sm:grid-cols-2 gap-2.5 mb-7">
                        {product.verifiedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-[#F5F2EB]/90">
                            <CheckCircle2 className="w-4 h-4 text-[#C9A24D] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-2 mb-8">
                        {product.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#18181C] text-[#9C968B] border border-white/[0.07]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3.5">
                        <Link
                          href={product.primaryHref}
                          className="btn-gold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2"
                        >
                          <span>Explore {product.name}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={product.demoHref}
                          className="btn-outline-gold px-5 py-3 rounded-xl text-sm inline-flex items-center gap-1.5"
                        >
                          <span>Request Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#C9A24D]" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <div className="rounded-2xl overflow-hidden border border-[#C9A24D]/30 bg-[#09090B]">
                        <div className="px-4 py-2.5 bg-[#18181C] border-b border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-[#9C968B]">
                          <span>{product.name} &bull; Primary Console</span>
                          <span className="text-[#C9A24D]">Live UI</span>
                        </div>
                        <div className="relative h-64 sm:h-80 w-full">
                          <Image
                            src={product.screenshots[0].src}
                            alt={product.screenshots[0].title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {product.screenshots.slice(1).map((shot) => (
                          <div
                            key={shot.title}
                            className="rounded-xl overflow-hidden border border-white/10 bg-[#09090B] text-left"
                          >
                            <div className="relative h-28 w-full">
                              <Image
                                src={shot.src}
                                alt={shot.title}
                                fill
                                sizes="(max-width: 1024px) 50vw, 25vw"
                                className="object-cover object-top"
                              />
                            </div>
                            <div className="p-2.5">
                              <p className="text-[11px] font-semibold text-[#F5F2EB] truncate">{shot.title}</p>
                              <p className="text-[10px] text-[#9C968B] line-clamp-1">{shot.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8 border-t border-white/[0.08]">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
            {[
              {
                icon: ShieldCheck,
                title: "Strict Role Permissions",
                desc: "Granular access limits ensuring staff and parents access only authorized workflows.",
              },
              {
                icon: Server,
                title: "Cloud Architecture",
                desc: "TypeScript, Next.js route handlers, and PostgreSQL/MongoDB storage.",
              },
              {
                icon: Lock,
                title: "Private Data Isolation",
                desc: "Server-only credentials and zero public indexing of administrative portals.",
              },
              {
                icon: Activity,
                title: "Operator Speed",
                desc: "Clean workflows engineered for front-desk staff, doctors, and teachers.",
              },
            ].map((card) => {
              const CIcon = card.icon;
              return (
                <div key={card.title} className="surface-card rounded-2xl p-6">
                  <div className="w-9 h-9 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center mb-4">
                    <CIcon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#F5F2EB] mb-1.5">{card.title}</h3>
                  <p className="text-xs text-[#9C968B] leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
