"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Cta() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 sm:px-8 py-20">
      <div className="rounded-2xl border border-[#C9A24D]/30 bg-[#111114] px-6 py-14 sm:px-12 sm:py-18 text-center relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(201,162,77,0.12),transparent_60%)]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C9A24D] mb-4">
            Start a Conversation
          </p>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2EB] mb-5 leading-tight max-w-2xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Ready to build reliable software or launch high-velocity UGC ads?
          </h2>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#9C968B] mb-8">
            Evaluate DentalOS for your clinic, schedule a SchoolOS campus walkthrough, order a $200 UGC Starter Pack, or scope a custom engineering build.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto justify-center">
            <Link
              href="/contact"
              className="btn-gold rounded-xl px-7 py-3.5 text-sm inline-flex items-center justify-center gap-2 group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/ugc-ads"
              className="btn-outline-gold rounded-xl px-6 py-3.5 text-sm inline-flex items-center justify-center"
            >
              <span>UGC Ads ($200 Pack)</span>
            </Link>

            <Link
              href="/booking"
              className="btn-outline-gold rounded-xl px-6 py-3.5 text-sm inline-flex items-center justify-center"
            >
              <span>Book Strategy Call</span>
            </Link>
          </div>

          <p className="mt-8 text-[#9C968B] text-xs font-mono">
            Direct email &bull;{" "}
            <a
              href="mailto:official.launchstack@gmail.com"
              className="text-[#F5F2EB] hover:text-[#C9A24D] transition-colors"
            >
              official.launchstack@gmail.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
