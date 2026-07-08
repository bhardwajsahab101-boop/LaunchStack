"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What is your typical project budget range?",
    answer: "Our projects typically range from ₹1 Lakh to ₹10 Lakhs+ depending on the architectural complexity, integrations, and timeline requirements. We provide a fully scoped milestone budget estimate upfront with zero hidden margins.",
  },
  {
    question: "How fast can you build and launch a startup MVP?",
    answer: "A production-grade startup MVP typically takes between 4 to 8 weeks to design, develop, test, and deploy. We structure development iteratively, showing you live client-staging updates every single week.",
  },
  {
    question: "Who owns the source code and intellectual property?",
    answer: "You do. 100% contractually. Upon milestone completion, all source code commits, database schemas, deployment keys, and design assets are fully transferred to your company's credentials. We maintain zero proprietary lock-ins.",
  },
  {
    question: "Do you offer post-launch support and hosting maintenance?",
    answer: "Yes. We provide comprehensive SLA maintenance plans. This includes 24/7 server monitoring, dependency updates, security patches, database optimizations, and a bucket of monthly hours for incremental feature changes.",
  },
  {
    question: "Can you build integrations with our legacy systems or third-party APIs?",
    answer: "Absolutely. We specialize in designing secure API gateways to connect legacy database nodes (SQL Server, Oracle), CRM software (Salesforce, Zoho), ERP platforms, and payment processors (Stripe, Razorpay) with Next.js/React frontiers.",
  },
];

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 sm:py-16 relative bg-[#030014] border-t border-white/[0.04]">
      {/* Background glowing blob */}
      <div className="glow-orb top-[40%] left-[10%] w-[380px] h-[380px] bg-indigo-500/5 animate-pulse-slow" />

      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4"
          >
            <span>Common Questions</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl text-base text-slate-400"
          >
            Clear answers about pricing, timelines, code ownership, and how we operate.
          </motion.p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = expandedIndex === index;

            return (
              <div
                key={index}
                className="glass rounded-2xl border border-white/[0.04] overflow-hidden transition-all duration-300 hover:border-white/[0.08]"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left text-white font-bold text-sm sm:text-base hover:bg-white/[0.01] transition-colors gap-4"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400 shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-slate-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-indigo-400" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" as const }}
                    >
                      <div className="p-5 sm:p-6 pt-0 sm:pt-0 border-t border-white/[0.02] text-xs sm:text-sm text-slate-400 leading-relaxed text-left bg-white/[0.005]">
                        <p className="mt-4">{faq.answer}</p>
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
