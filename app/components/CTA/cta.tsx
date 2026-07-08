"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Cta() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 sm:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-[#0A071E]/40 backdrop-blur-md px-6 py-16 sm:px-12 sm:py-20 text-center shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
      >
        {/* Soft radial glow in background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/10 opacity-70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-violet-400/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Launch Your Next Product</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-xl">
            Have an idea? Let’s engineer it.
          </h2>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-400 mb-8">
            From architecture planning to production deployment, we deliver high-performance codebases and premium interfaces for fast-growing companies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Link
              href="/booking"
              className="btn-premium rounded-xl px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2 group"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="#products"
              className="btn-secondary-premium rounded-xl px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center"
            >
              Explore Products
            </Link>
          </div>

          <p className="mt-6 text-slate-500 text-xs font-mono">
            Direct access to senior tech lead · No sales fluff
          </p>
        </div>
      </motion.div>
    </section>
  );
}

