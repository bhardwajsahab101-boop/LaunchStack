"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Stethoscope, GraduationCap, Video } from "lucide-react";
import HeroStage from "../three/HeroStage";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 atelier-grid"
    >
      {/* Subtle overhead ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(201,162,77,0.11),transparent_70%)]"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 text-left">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A24D] mb-5">
              Software Engineering &bull; Vertical SaaS &bull; AI Creative Studio
            </p>

            <h1
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.02em] text-[#F5F2EB] leading-[1.06] mb-6"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Precision software systems and creative assets built for commercial scale.
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-[#9C968B] leading-relaxed mb-8">
              LaunchStack is an engineering-led technology studio building production vertical SaaS platforms—<strong className="text-[#F5F2EB] font-medium">DentalOS</strong> and{" "}
              <strong className="text-[#F5F2EB] font-medium">SchoolOS</strong>—custom fullstack applications, and human-directed AI UGC video ads for US e-commerce brands.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mb-12">
              <Link
                href="/#products"
                className="btn-gold rounded-xl px-7 py-3.5 text-sm inline-flex items-center justify-center gap-2 group"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="btn-outline-gold rounded-xl px-6 py-3.5 text-sm inline-flex items-center justify-center"
              >
                <span>Start a Project</span>
              </Link>
            </div>

            {/* Capabilities Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10 pt-6 w-full">
              <Link
                href="/dental-os"
                className="group rounded-xl border border-white/[0.07] bg-[#111114] p-3.5 hover:border-[#C9A24D]/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F2EB] group-hover:text-[#E5C883]">
                  <Stethoscope className="w-3.5 h-3.5 text-[#C9A24D]" />
                  <span>DentalOS</span>
                </div>
                <p className="text-[11px] text-[#9C968B] mt-1">Clinic ERP &amp; Billing</p>
              </Link>

              <Link
                href="/school-os"
                className="group rounded-xl border border-white/[0.07] bg-[#111114] p-3.5 hover:border-[#C9A24D]/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F2EB] group-hover:text-[#E5C883]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#C9A24D]" />
                  <span>SchoolOS</span>
                </div>
                <p className="text-[11px] text-[#9C968B] mt-1">Campus Admin Node</p>
              </Link>

              <Link
                href="/ugc-ads"
                className="group rounded-xl border border-white/[0.07] bg-[#111114] p-3.5 hover:border-[#C9A24D]/40 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F2EB] group-hover:text-[#E5C883]">
                  <Video className="w-3.5 h-3.5 text-[#C9A24D]" />
                  <span>UGC Ads</span>
                </div>
                <p className="text-[11px] text-[#9C968B] mt-1">LumeFlow Creative by LaunchStack</p>
              </Link>
            </div>
          </motion.div>

          {/* Right 3D Architectural Sculpture Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <HeroStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
