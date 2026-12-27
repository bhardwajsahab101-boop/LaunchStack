"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Rocket, Video, Code2, BarChart3, ShieldCheck } from "lucide-react";

type CapabilityTrack = {
  index: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  href: string;
  cta: string;
  icon: React.ComponentType<{ className?: string }>;
};

const primaryTracks: CapabilityTrack[] = [
  {
    index: "01",
    tag: "Custom Software & MVPs",
    title: "Fullstack Web & API Engineering",
    description:
      "Production Next.js, TypeScript, and PostgreSQL/MongoDB systems built from clear technical specifications—clean data models, role-scoped permissions, and reliable cloud deployments.",
    deliverables: ["Startup MVPs & Internal Ops Tools", "REST/App Router APIs & Integrations", "Role-Based Admin Consoles"],
    href: "/contact?service=Custom%20Software%20Development",
    cta: "Scope a Custom Build",
    icon: Code2,
  },
  {
    index: "02",
    tag: "Vertical SaaS Platforms",
    title: "Multi-Tenant SaaS Architecture",
    description:
      "End-to-end SaaS platforms proven across our own DentalOS and SchoolOS products—structured tenant isolation, billing ledgers, reporting dashboards, and resilient serverless endpoints.",
    deliverables: ["Multi-Role Access & Auditability", "Invoicing & Operational Dashboards", "Database Schema & Migration Strategy"],
    href: "/products",
    cta: "Inspect Live SaaS Products",
    icon: Layers,
  },
  {
    index: "03",
    tag: "LumeFlow Creative by LaunchStack",
    title: "AI-Assisted UGC Video Advertising",
    description:
      "Operated under LumeFlow Creative by LaunchStack: conversion-oriented 9:16 video ads for US e-commerce brands in skincare, beauty, and pet niches—combining AI visual generation with human art direction and quality review.",
    deliverables: ["5 Video Ads / 3 Hooks ($200 Starter)", "48–72 Hour Delivery Turnaround", "TikTok, Reels & Meta Ready MP4s"],
    href: "/ugc-ads",
    cta: "Explore LumeFlow Creative",
    icon: Video,
  },
];

const secondaryCapabilities = [
  {
    icon: Rocket,
    title: "Rapid MVP Launches",
    detail: "Scoped milestone sprints from schema architecture to live production CDN.",
  },
  {
    icon: BarChart3,
    title: "Operational Dashboards",
    detail: "Clear clinical, institutional, and revenue interfaces without visual clutter.",
  },
  {
    icon: ShieldCheck,
    title: "Production Hardening",
    detail: "Server-side auth, rate limiting, input validation, and zero-trust data boundaries.",
  },
];

export default function Service() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#09090B] border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Asymmetric Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-16 text-left">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
              Studio Capabilities
            </p>
            <h2
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Three Distinct Practices Under One Engineering Roof
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#9C968B] leading-relaxed">
              Rather than scattering focus across generic agency retainers, LaunchStack operates three specialized tracks built on shared engineering discipline.
            </p>
          </div>
        </div>

        {/* Architectural Horizontal Tracks */}
        <div className="space-y-5 mb-10">
          {primaryTracks.map((track, idx) => {
            const Icon = track.icon;
            return (
              <motion.div
                key={track.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="surface-card surface-card-hover rounded-2xl p-6 sm:p-8 lg:p-10 text-left"
              >
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#C9A24D]">{track.index}</span>
                      <span className="h-px w-6 bg-[#C9A24D]/40" />
                      <span className="text-xs font-mono uppercase tracking-wider text-[#9C968B]">
                        {track.tag}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#18181C] border border-[#C9A24D]/25 text-[#C9A24D] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F2EB]">
                        {track.title}
                      </h3>
                    </div>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-xs sm:text-sm text-[#9C968B] leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-col justify-between gap-4 lg:items-end">
                    <ul className="space-y-1.5 text-xs text-[#F5F2EB]/85 lg:text-right">
                      {track.deliverables.map((item) => (
                        <li key={item} className="font-mono text-[11px] text-[#9C968B]">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={track.href}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C9A24D] hover:text-[#E5C883] transition-colors"
                    >
                      <span>{track.cta}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Supporting Strip */}
        <div className="grid sm:grid-cols-3 gap-4">
          {secondaryCapabilities.map((item) => {
            const ItemIcon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/[0.07] bg-[#111114]/60 p-5 text-left flex items-start gap-3.5"
              >
                <ItemIcon className="w-4 h-4 text-[#C9A24D] shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-semibold text-[#F5F2EB]">{item.title}</h4>
                  <p className="text-xs text-[#9C968B] mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
