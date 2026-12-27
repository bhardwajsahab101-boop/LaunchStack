"use client";

import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 text-left">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#F5F2EB] mb-4"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#C9A24D]/45 bg-[#18181C]">
                <span className="h-2 w-2 rounded-xs bg-[#C9A24D]" />
              </span>
              <span>
                Launch<span className="text-[#C9A24D]">Stack</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#9C968B] max-w-sm mb-6">
              International software engineering studio building vertical SaaS products—DentalOS and SchoolOS—and AI-assisted UGC video advertising for growing brands.
            </p>
            <Link
              href="/contact"
              className="btn-outline-gold rounded-xl px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A24D]" />
            </Link>
          </div>

          {/* Software Products Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-mono text-[#C9A24D] uppercase tracking-widest mb-4">
              Software Products
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/dental-os"
                  className="text-[#F5F2EB]/90 hover:text-[#C9A24D] transition-colors flex items-center justify-between"
                >
                  <span>DentalOS</span>
                  <span className="text-[10px] text-[#9C968B] font-mono">Clinic ERP</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/school-os"
                  className="text-[#F5F2EB]/90 hover:text-[#C9A24D] transition-colors flex items-center justify-between"
                >
                  <span>SchoolOS</span>
                  <span className="text-[10px] text-[#9C968B] font-mono">Education SaaS</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-[#C9A24D] hover:text-[#E5C883] transition-colors inline-flex items-center gap-1 font-medium"
                >
                  <span>All Products Overview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Creative & UGC Ads Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-mono text-[#C9A24D] uppercase tracking-widest mb-4">
              LumeFlow Creative
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/ugc-ads" className="text-[#F5F2EB]/90 hover:text-[#C9A24D] transition-colors">
                  UGC Video Ads
                </Link>
              </li>
              <li>
                <Link href="/ugc-ads#pricing" className="text-[#9C968B] hover:text-[#F5F2EB] transition-colors">
                  $200 Starter Pack
                </Link>
              </li>
              <li>
                <Link href="/creative-services" className="text-[#9C968B] hover:text-[#F5F2EB] transition-colors">
                  LumeFlow Overview
                </Link>
              </li>
              <li>
                <Link href="/ugc-ads#brief-form" className="text-[#9C968B] hover:text-[#F5F2EB] transition-colors">
                  Submit Ad Brief
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-mono text-[#C9A24D] uppercase tracking-widest mb-4">
              Studio &amp; Inquiries
            </h3>
            <ul className="space-y-3 text-sm mb-5">
              <li>
                <Link href="/about" className="text-[#F5F2EB]/90 hover:text-[#C9A24D] transition-colors">
                  About LaunchStack
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#F5F2EB]/90 hover:text-[#C9A24D] transition-colors">
                  Contact Studio
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-[#F5F2EB]/90 hover:text-[#C9A24D] transition-colors">
                  Book Consultation
                </Link>
              </li>
            </ul>

            <a
              href="mailto:official.launchstack@gmail.com"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#111114] hover:border-[#C9A24D]/40 px-3.5 py-2.5 transition-colors"
            >
              <span className="text-xs font-medium text-[#F5F2EB] truncate">
                official.launchstack@gmail.com
              </span>
              <Mail className="w-3.5 h-3.5 text-[#C9A24D] shrink-0 ml-2" />
            </a>
          </div>
        </div>

        {/* Bottom Row (No public /admin link) */}
        <div className="mt-12 border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9C968B] font-mono">
          <span>&copy; {currentYear} LaunchStack. All rights reserved.</span>
          <span>Software Engineering &bull; Vertical SaaS &bull; AI Creative Studio</span>
        </div>
      </div>
    </footer>
  );
}
