"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What software products does LaunchStack currently offer?",
    answer:
      "LaunchStack builds and maintains two production vertical SaaS platforms: DentalOS (dental practice management with tooth-wise treatment charting, schedules, and itemized billing) and SchoolOS (school administration with student rosters, attendance roll-calls, fee ledgers, and a dedicated parent portal).",
  },
  {
    question: "How does the $200 UGC Ads Starter Pack work?",
    answer:
      "Our dedicated /ugc-ads service produces AI-assisted, creator-style 9:16 video advertisements with human creative direction and quality review for US e-commerce brands. The $200 Starter Pack includes 5 video ads across 3 creative hooks, delivered in 48–72 hours with 1 revision round. No physical product shipping is required.",
  },
  {
    question: "How do I schedule a demo of DentalOS or SchoolOS?",
    answer:
      "Visit the DentalOS or SchoolOS product pages to submit a walkthrough request, or reach out through /contact or /booking. Our team reviews every submission and responds within 24 business hours.",
  },
  {
    question: "Can LaunchStack engineer custom SaaS applications or internal tools?",
    answer:
      "Yes. Alongside our vertical SaaS products, we engineer custom fullstack web platforms, operational dashboards, and API integrations using Next.js, TypeScript, PostgreSQL/Supabase, and MongoDB.",
  },
  {
    question: "Who owns the source code for custom engineering engagements?",
    answer:
      "Clients retain 100% ownership of custom-built repositories, database schemas, and deployment configurations upon milestone completion.",
  },
  {
    question: "How are payments handled for UGC Ads and custom projects?",
    answer:
      "Once your brief is reviewed and scope is confirmed, invoices are issued cleanly via Wise or PayPal for international clients (with standard bank transfer options where applicable). We never charge your card automatically on the website.",
  },
];

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-[#09090B] border-t border-white/[0.08]">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <div className="text-left mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9A24D] mb-3">
            Common Questions
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F2EB]"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = expandedIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/[0.08] bg-[#111114] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left text-[#F5F2EB] font-medium text-sm sm:text-base gap-4 hover:bg-[#18181C]/60 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C9A24D] transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 border-t border-white/[0.06] text-xs sm:text-sm text-[#9C968B] leading-relaxed text-left">
                        <p className="mt-3">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
