"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";

type Product = {
  id: string;
  name: string;
  subtitle: string;
  statusText: string;
  description: string;
  features: string[];
  techStack: string[];
  demoHref: string;
  detailsHref: string;
  previewImage: string;
  secondaryImage: string;
};

const products: Product[] = [
  {
    id: "dental-os",
    name: "DentalOS",
    subtitle: "Dental Clinic ERP & Practice Operations",
    statusText: "Production Ready",
    description:
      "Unified clinical practice software engineered around real dental workflows—patient histories, tooth-wise treatment charting, multi-doctor chair calendars, role permissions, and itemized billing.",
    features: [
      "Tooth-wise treatment planning and clinical procedure ledgers",
      "Doctor-wise appointment queues with WhatsApp/SMS reminders",
      "Itemized invoicing, discount tracking, and balance-due histories",
      "Role-scoped permissions for clinic admins, doctors, and front desks",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    demoHref: "/contact?product=dental-os",
    detailsHref: "/dental-os",
    previewImage: "/Dashboard.png",
    secondaryImage: "/patients.png",
  },
  {
    id: "school-os",
    name: "SchoolOS",
    subtitle: "Institutional Administration & Parent Portal",
    statusText: "Production Ready",
    description:
      "A centralized operating node for K-12 schools and academies. Streamline student enrollment, daily attendance roll-calls, tuition fee ledgers, exam report cards, and mobile parent access.",
    features: [
      "Centralized student directory and academic grade histories",
      "Dedicated parent portal with phone-based authentication",
      "Classroom attendance roll-calls and automated absent alerts",
      "Term tuition fee structures, receipts, and balance reconciliation",
    ],
    techStack: ["Next.js", "React 19", "TypeScript", "Supabase"],
    demoHref: "/contact?product=school-os",
    detailsHref: "/school-os",
    previewImage: "/school_admin.png",
    secondaryImage: "/appointments.png",
  },
];

export default function Projects() {
  return (
    <section id="products" className="py-20 sm:py-24 bg-[#09090B] border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl text-left">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
              Flagship Software Platforms
            </p>
            <h2
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB]"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Vertical SaaS Built for Daily Operations
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-[#C9A24D] hover:text-[#E5C883] inline-flex items-center gap-1.5 self-start md:self-auto"
          >
            <span>Compare all products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Showcases */}
        <div className="space-y-14">
          {products.map((product, index) => {
            const isReversed = index % 2 === 1;
            const tiltClass = isReversed ? "device-tilt-left" : "device-tilt-right";

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border border-white/[0.09] bg-[#111114] p-6 sm:p-10 lg:p-12"
              >
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Text Column */}
                  <div className={`lg:col-span-6 text-left ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#C9A24D]">
                        {product.subtitle}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {product.statusText}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-semibold text-[#F5F2EB] tracking-tight mb-4">
                      {product.name}
                    </h3>

                    <p className="text-sm sm:text-base text-[#9C968B] leading-relaxed mb-6">
                      {product.description}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {product.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F2EB]/90">
                          <CheckCircle2 className="w-4 h-4 text-[#C9A24D] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2 mb-8">
                      {product.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#18181C] text-[#9C968B] border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5">
                      <Link
                        href={product.detailsHref}
                        className="btn-gold px-6 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2"
                      >
                        <span>Explore {product.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={product.demoHref}
                        className="btn-outline-gold px-5 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5"
                      >
                        <span>Request Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#C9A24D]" />
                      </Link>
                    </div>
                  </div>

                  {/* Floating CSS 3D Perspective Mockup Column */}
                  <div className={`lg:col-span-6 perspective-stage ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className={`relative ${tiltClass}`}>
                      <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#09090B] overflow-hidden shadow-[0_28px_60px_rgba(0,0,0,0.75)]">
                        <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181C] border-b border-white/[0.08]">
                          <span className="text-[10px] font-mono text-[#9C968B] uppercase tracking-wider">
                            {product.name} Console
                          </span>
                          <span className="text-[10px] font-mono text-[#C9A24D]">Live Interface</span>
                        </div>
                        <div className="relative aspect-[16/10] w-full bg-[#09090B]">
                          <Image
                            src={product.previewImage}
                            alt={`${product.name} primary interface`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>

                      {/* Floating Secondary Device Inset */}
                      <div className="hidden sm:block absolute -bottom-5 -right-3 w-48 rounded-xl border border-[#C9A24D]/35 bg-[#111114] p-1.5 shadow-2xl">
                        <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#09090B]">
                          <Image
                            src={product.secondaryImage}
                            alt={`${product.name} secondary view`}
                            fill
                            sizes="192px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
