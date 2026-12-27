"use client";

import { ShieldCheck, Award, HeartHandshake } from "lucide-react";

export default function Founder() {
  return (
    <section id="founder" className="py-20 sm:py-24 bg-[#0D0D10] border-t border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Studio Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#111114] p-7 sm:p-8 text-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#18181C] border border-[#C9A24D]/40 flex items-center justify-center text-[#C9A24D] font-semibold text-lg tracking-wider shrink-0">
                  LS
                </div>
                <div>
                  <h3 className="font-semibold text-[#F5F2EB] text-base">LaunchStack Leadership</h3>
                  <p className="text-[11px] text-[#C9A24D] font-mono uppercase tracking-wider mt-0.5">
                    Founder-Led Engineering Studio
                  </p>
                </div>
              </div>

              <blockquote className="text-sm italic text-[#F5F2EB]/90 leading-relaxed mb-6 border-l-2 border-[#C9A24D]/50 pl-4">
                &ldquo;We treat every client system with the same architectural discipline we apply to our own SaaS products—direct senior execution, clean schemas, and zero agency hand-off noise.&rdquo;
              </blockquote>

              <div className="border-t border-white/[0.08] pt-4 flex justify-between items-center text-[10px] text-[#9C968B] font-mono uppercase tracking-wider">
                <span>Product &amp; Creative Lab</span>
                <span className="text-[#C9A24D]">India &bull; US &bull; Global</span>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7 text-left flex flex-col items-start">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
              Studio Philosophy
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F2EB] mb-5"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Built by Engineers Who Ship Real Products
            </h2>

            <p className="text-sm sm:text-base text-[#9C968B] leading-relaxed mb-8">
              LaunchStack operates as an independent software engineering and AI creative house. Instead of passing client builds through layers of account managers, our engineering leadership stays directly involved across architecture, UI craft, deployment reliability, and commercial creative direction.
            </p>

            <div className="space-y-3.5 w-full">
              {[
                {
                  icon: ShieldCheck,
                  title: "Maintainable, Documented Codebases",
                  desc: "Strict TypeScript, clean database schemas, and modular Next.js code your internal team can own with confidence.",
                },
                {
                  icon: Award,
                  title: "Intentional Design & Commercial Clarity",
                  desc: "Interfaces and video ads designed around clarity, speed, and measurable user actions rather than decorative clutter.",
                },
                {
                  icon: HeartHandshake,
                  title: "Direct Principal Communication",
                  desc: "Transparent scope, realistic timelines, and direct communication with the engineers building your product.",
                },
              ].map((value) => {
                const ValIcon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="flex gap-4 items-start p-4 rounded-xl border border-white/[0.07] bg-[#111114]"
                  >
                    <div className="p-2 bg-[#18181C] border border-[#C9A24D]/25 rounded-lg text-[#C9A24D] shrink-0">
                      <ValIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#F5F2EB] text-sm mb-1">{value.title}</h4>
                      <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{value.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
