"use client";

import Link from "next/link";
import {
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  GraduationCap,
  Video,
  Cpu,
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

export default function AboutClient() {
  return (
    <div className="bg-[#09090B] text-[#F5F2EB] min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-20 max-w-6xl mx-auto px-6 sm:px-8 text-left atelier-grid">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A24D] mb-4">
            About LaunchStack
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] mb-6 leading-[1.08] max-w-4xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Engineering Vertical Software &amp; Commercial Creative Systems
          </h1>
          <p className="text-base sm:text-lg text-[#9C968B] max-w-2xl leading-relaxed">
            LaunchStack is an independent software engineering company and AI creative studio. We design and maintain vertical SaaS products, build custom web platforms, and produce human-directed UGC video advertising for growing brands.
          </p>
        </section>

        <section className="py-16 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8 grid md:grid-cols-2 gap-8 text-left">
            <div className="surface-card rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181C] text-[#E5C883] text-xs font-mono border border-[#C9A24D]/30 mb-6">
                  <Layers className="w-3.5 h-3.5 text-[#C9A24D]" />
                  <span>Vertical SaaS &amp; Engineering</span>
                </div>
                <h2 className="text-2xl font-semibold text-[#F5F2EB] mb-4">Software Products</h2>
                <p className="text-sm text-[#9C968B] leading-relaxed mb-6">
                  We build focused management systems that eliminate operational friction in healthcare and education—engineered with strict role-based security and fast web interfaces.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="p-3.5 rounded-xl bg-[#09090B] border border-white/[0.07] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Stethoscope className="w-4 h-4 text-[#C9A24D]" />
                      <div>
                        <p className="text-xs font-semibold text-[#F5F2EB]">DentalOS</p>
                        <p className="text-[11px] text-[#9C968B]">Clinic ERP, tooth charting, schedules &amp; billing.</p>
                      </div>
                    </div>
                    <Link href="/dental-os" className="text-xs text-[#C9A24D] hover:text-[#E5C883] font-medium">
                      View &rarr;
                    </Link>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#09090B] border border-white/[0.07] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="w-4 h-4 text-[#C9A24D]" />
                      <div>
                        <p className="text-xs font-semibold text-[#F5F2EB]">SchoolOS</p>
                        <p className="text-[11px] text-[#9C968B]">Student roster, parent portal &amp; attendance.</p>
                      </div>
                    </div>
                    <Link href="/school-os" className="text-xs text-[#C9A24D] hover:text-[#E5C883] font-medium">
                      View &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                href="/products"
                className="text-xs text-[#C9A24D] font-semibold hover:text-[#E5C883] inline-flex items-center gap-1.5"
              >
                <span>Explore all software products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="surface-card rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181C] text-[#E5C883] text-xs font-mono border border-[#C9A24D]/30 mb-6">
                  <Video className="w-3.5 h-3.5 text-[#C9A24D]" />
                  <span>UGC Ads &amp; LumeFlow Creative</span>
                </div>
                <h2 className="text-2xl font-semibold text-[#F5F2EB] mb-4">AI Creative Advertising</h2>
                <p className="text-sm text-[#9C968B] leading-relaxed mb-6">
                  Through our commercial UGC practice and <strong>LumeFlow Creative</strong> studio, we produce AI-assisted, creator-style 9:16 video ads for US e-commerce brands in skincare, beauty, and pet products.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="p-3.5 rounded-xl bg-[#09090B] border border-white/[0.07]">
                    <p className="text-xs font-semibold text-[#F5F2EB] mb-1">Human Art Direction &amp; Review</p>
                    <p className="text-[11px] text-[#9C968B]">
                      Every script, hook, sound mix, and caption is directed and reviewed by a human creative specialist.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#09090B] border border-white/[0.07]">
                    <p className="text-xs font-semibold text-[#F5F2EB] mb-1">$200 Starter Pack (48–72h Delivery)</p>
                    <p className="text-[11px] text-[#9C968B]">
                      5 vertical video ads across 3 creative hooks with 1 revision round—no physical shipping required.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/ugc-ads"
                  className="text-xs text-[#C9A24D] font-semibold hover:text-[#E5C883] inline-flex items-center gap-1.5"
                >
                  <span>Explore UGC Ads ($200 Pack)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/creative-services"
                  className="text-xs text-[#9C968B] font-medium hover:text-[#F5F2EB]"
                >
                  LumeFlow Studio &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 max-w-6xl mx-auto px-6 sm:px-8 border-t border-white/[0.08]">
          <div className="text-left mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-2">
              Operating Ethos
            </p>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB]"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              How We Work
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: CheckCircle2,
                title: "Verified Capabilities Only",
                desc: "We present genuine software workflows, real screenshots, and working sample videos—without fabricated metrics or endorsements.",
              },
              {
                icon: Cpu,
                title: "Modern Engineering Standards",
                desc: "Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase, and MongoDB with server-side auth and validated API boundaries.",
              },
              {
                icon: Sparkles,
                title: "Disciplined Interface Craft",
                desc: "Clear typography, responsive layouts, and purposeful interactions built for operators and customers alike.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="surface-card rounded-2xl p-7">
                  <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-[#C9A24D]/30 text-[#C9A24D] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F2EB] mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="py-16 border-t border-white/[0.08] bg-[#0D0D10]">
          <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
            <h2
              className="text-2xl sm:text-3xl font-semibold text-[#F5F2EB] mb-4"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Connect With LaunchStack
            </h2>
            <p className="text-[#9C968B] text-sm mb-8 max-w-xl mx-auto">
              Discuss DentalOS, SchoolOS, custom software builds, or UGC video production with our team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/contact" className="btn-gold px-7 py-3.5 rounded-xl text-sm">
                Start a Project
              </Link>
              <Link href="/products" className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm">
                View Software Products
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
