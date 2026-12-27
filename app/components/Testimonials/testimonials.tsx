"use client";

import { ShieldCheck, Code2, Lock, CheckCircle2 } from "lucide-react";

const standards = [
  {
    title: "Strict TypeScript & Clean Architecture",
    category: "Code Integrity",
    icon: Code2,
    description:
      "Every module is written with typed schemas, validated request boundaries, and modular components built for long-term maintainability.",
    metrics: ["Strict TypeScript Compilation", "Server-First Next.js App Router", "Zero Unnecessary Bloat"],
  },
  {
    title: "Server-Side Auth & Data Isolation",
    category: "Security Posture",
    icon: Lock,
    description:
      "Administrative operations are gated by server-only credentials, HTTP-only signed sessions, CSRF checks, and role-scoped access boundaries.",
    metrics: ["No Client-Exposed Secrets", "Rate-Limited Public Forms", "Validated Input Sanitization"],
  },
  {
    title: "Verifiable Work Over Empty Claims",
    category: "Transparency",
    icon: ShieldCheck,
    description:
      "We present genuine product screenshots, working sample video reels, and accurate engineering capabilities—never fabricated logos, metrics, or compliance badges.",
    metrics: ["Real Product Interfaces", "Working Video Demonstrations", "Clear Commercial Scope"],
  },
];

export default function Testimonials() {
  return (
    <section id="standards" className="py-20 sm:py-24 bg-[#09090B] border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="text-left max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
            Trust &amp; Engineering Proof
          </p>
          <h2
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB] mb-4"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Engineering Standards We Stand Behind
          </h2>
          <p className="text-sm sm:text-base text-[#9C968B]">
            Baseline technical commitments enforced across every LaunchStack software product and client engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {standards.map((std) => {
            const Icon = std.icon;
            return (
              <div
                key={std.title}
                className="surface-card surface-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#9C968B]">
                      {std.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#F5F2EB] mb-2.5">{std.title}</h3>
                  <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed mb-6">
                    {std.description}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-4 space-y-2">
                  {std.metrics.map((m) => (
                    <div key={m} className="flex items-center gap-2 text-xs text-[#F5F2EB]/85">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A24D] shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
