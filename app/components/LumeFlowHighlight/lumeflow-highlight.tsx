"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const showcasePreviews = [
  {
    src: "/media/poster_skincare_moisturizer.png",
    title: "Barrier Hydration Routine",
    category: "Skincare",
  },
  {
    src: "/media/poster_makeup_blush.png",
    title: "Liquid Blush Glow",
    category: "Beauty",
  },
  {
    src: "/media/poster_pet_toy.png",
    title: "Durable Playtime Toy",
    category: "Pet Products",
  },
];

export default function LumeFlowHighlight() {
  return (
    <section className="py-20 sm:py-24 bg-[#0D0D10] border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#111114] p-8 sm:p-12 lg:p-14">
          <div className="grid lg:grid-cols-12 gap-12 items-center text-left">
            {/* Commercial Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D]">
                Creative Division &bull; LumeFlow Creative by LaunchStack
              </p>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F2EB] tracking-tight leading-[1.08]"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                AI-Assisted UGC Video Ads for US E-Commerce Brands
              </h2>

              <p className="text-sm sm:text-base text-[#9C968B] leading-relaxed">
                Alongside software engineering, LaunchStack operates <strong className="text-[#F5F2EB] font-medium">LumeFlow Creative by LaunchStack</strong>—our dedicated UGC-style creative advertising practice for skincare, beauty, and pet brands testing high-velocity paid social hooks.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                {[
                  "UGC Starter Pack: $200 for 5 video ads",
                  "3 distinct creative hooks per pack",
                  "48–72-hour turnaround with 1 revision round",
                  "Human art direction & platform-native pacing",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#F5F2EB]/90">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A24D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/ugc-ads"
                  className="btn-gold px-7 py-3.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2"
                >
                  <span>Explore UGC Ads ($200 Pack)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/creative-services"
                  className="btn-outline-gold px-5 py-3.5 rounded-xl text-xs sm:text-sm"
                >
                  About LumeFlow Creative
                </Link>
              </div>
            </div>

            {/* 3 Vertical 9:16 Sample Previews */}
            <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
              {showcasePreviews.map((item) => (
                <Link
                  key={item.title}
                  href="/ugc-ads#samples"
                  className="group relative aspect-[9/15] rounded-xl overflow-hidden border border-white/10 bg-[#09090B] hover:border-[#C9A24D]/50 transition-colors"
                >
                  <Image
                    src={item.src}
                    alt={`${item.title} sample ad preview`}
                    fill
                    sizes="(max-width: 1024px) 33vw, 18vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#09090B]/80 text-[#E5C883] border border-[#C9A24D]/30">
                      Sample
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <p className="text-xs font-semibold text-[#F5F2EB] leading-tight">{item.title}</p>
                    <p className="text-[10px] font-mono text-[#9C968B] mt-0.5">{item.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
