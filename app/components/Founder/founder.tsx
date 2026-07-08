"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Heart, Award } from "lucide-react";

export default function Founder() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="founder" className="py-12 sm:py-16 relative bg-[#030014] border-t border-white/[0.04]">
      {/* Background glowing blob */}
      <div className="glow-orb top-[40%] right-[10%] w-[380px] h-[380px] bg-indigo-500/5 animate-pulse-slow" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column: Visual card of Founder / Mission */}
          <motion.div variants={itemVariants} className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[360px] lg:max-w-none">
              {/* Card background shadow glow */}
              <div className="absolute -inset-4 rounded-3xl bg-indigo-500/10 blur-3xl opacity-80" />

              {/* Glass Card Wrapper */}
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A071E]/60 backdrop-blur-md p-6 sm:p-8 text-left shadow-2xl">
                {/* Visual Avatar Placeholder */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-extrabold text-2xl border border-white/10 shadow-md shadow-indigo-500/20 shrink-0">
                    LS
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">LaunchStack Studio</h4>
                    <p className="text-xs text-indigo-400 font-semibold font-mono uppercase tracking-wider">Engineering-First Lab</p>
                  </div>
                </div>

                <blockquote className="text-sm italic text-slate-300 leading-relaxed mb-6">
                  "Our mission is to replace sloppy agency templates with high-fidelity software engineering. We treat your product architecture with the same rigor as our own internal OS products."
                </blockquote>

                <div className="border-t border-white/10 pt-4 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>FOUNDED IN 2024</span>
                  <span>DELIVERING GLOBALLY</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mission narrative */}
          <motion.div variants={itemVariants} className="lg:col-span-7 text-left flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4">
              <span>Our Vision</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-6">
              Engineering-First Leadership
            </h2>

            <p className="text-base text-slate-400 leading-relaxed mb-8">
              At LaunchStack, we are engineers and designers first. We founded this studio out of frustration with standard agency processes—where projects are handed off to junior developers, quality is compromised, and communication drops after payment milestones. 
              <br /><br />
              We operate differently. We are co-founders on your journey. We restrict our client load to just 2-3 active projects simultaneously to ensure our senior architect leads every line of code, deployment pipeline, and UI design token.
            </p>

            {/* Core Values */}
            <div className="space-y-4 w-full">
              {[
                {
                  icon: ShieldCheck,
                  title: "Uncompromised Code Quality",
                  desc: "We write strict TypeScript, optimize db query pipelines, and document schema setups so internal teams can take over easily.",
                },
                {
                  icon: Award,
                  title: "High-Fidelity Design Standards",
                  desc: "Every interaction is custom-fit. No generic CSS framework layouts—we use micro-animations and cohesive tokens.",
                },
                {
                  icon: Heart,
                  title: "Radical Partner Transparency",
                  desc: "You have direct Slack/WhatsApp access to the senior tech lead. No project managers, no delays, no corporate tape.",
                },
              ].map((value, vidx) => {
                const ValIcon = value.icon;
                return (
                  <div key={vidx} className="flex gap-4 items-start p-4 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:border-white/[0.08] hover:bg-white/[0.02] transition-colors duration-300">
                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 shrink-0">
                      <ValIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm sm:text-base mb-1">{value.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{value.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
