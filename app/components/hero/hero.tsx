"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Database, Layout, ShieldCheck, Terminal } from "lucide-react";
import heroImg from "./Hero.png";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
  };

  const badgeVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 grid-bg">
      {/* Background glowing blobs */}
      <div className="glow-orb top-20 left-[10%] w-[400px] h-[400px] bg-indigo-600/10 animate-pulse-slow" />
      <div className="glow-orb top-40 right-[15%] w-[450px] h-[450px] bg-violet-600/10 animate-pulse-slow" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Premium Badge */}
            <motion.div
              variants={badgeVariants}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "3s" }} />
              <span>Premium Software Studio & Product Lab</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1] mb-6"
            >
              We engineer{" "}
              <span className="text-gradient-purple">exceptional</span> digital products.
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base text-slate-400 sm:text-lg leading-relaxed mb-8"
            >
              LaunchStack is an elite software development studio. We design, build, and scale
              production-ready SaaS platforms, custom enterprise systems, and high-performance Web apps for next-generation companies.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
            >
              <Link
                href="/booking"
                className="btn-premium rounded-xl px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2 group"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              <a
                href="#products"
                className="btn-secondary-premium rounded-xl px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center"
              >
                Explore Products
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 sm:gap-8 border-t border-white/10 pt-8 w-full max-w-lg"
            >
              <div>
                <p className="text-2xl font-bold text-white">₹10L+</p>
                <p className="text-xs text-slate-400">Average project size</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-slate-400">On-time delivery rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3+</p>
                <p className="text-xs text-slate-400">Active OS products</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image / Interactive Preview Container */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Radial glow background */}
              <div className="absolute -inset-4 rounded-3xl bg-indigo-500/10 blur-3xl opacity-80" />

              {/* Main Visual: Glass Card Wrapper */}
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A071E]/40 backdrop-blur-md p-2 shadow-2xl">
                {/* Visual Top Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.05] px-4 py-2.5 bg-[#030014]/50 rounded-t-xl mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-500/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">
                    launchstack_console.sh
                  </div>
                  <div className="w-4 h-4" />
                </div>

                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-slate-950/80">
                  <Image
                    src={heroImg}
                    alt="LaunchStack Product Dashboard Preview"
                    priority
                    fill
                    className="object-cover object-top opacity-90 transition-all duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Floating Mini Interactive Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" as const }}
                className="absolute -top-6 -left-6 hidden sm:flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0A071E]/80 backdrop-blur-md p-3 shadow-lg"
              >
                <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400">
                  <Database className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-medium">Architecture</p>
                  <p className="text-xs font-bold text-white">PostgreSQL & Prisma</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" as const }}
                className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0A071E]/80 backdrop-blur-md p-3 shadow-lg"
              >
                <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                  <Layout className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-medium">Performance</p>
                  <p className="text-xs font-bold text-white">99/100 Lighthouse</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
