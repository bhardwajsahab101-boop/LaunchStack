"use client";

import { motion } from "framer-motion";
import { Search, Compass, Paintbrush, Terminal, ShieldAlert, Rocket, HeartHandshake } from "lucide-react";

type ProcessStep = {
  num: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
};

const steps: ProcessStep[] = [
  {
    num: "01",
    title: "Discovery",
    description: "We audit your business requirements, define technical scope, and align on product goals to map out a structural blueprint.",
    icon: Search,
  },
  {
    num: "02",
    title: "Planning",
    description: "Architecting the technical ecosystem. We design databases, write API structures, and finalize the milestone sprints.",
    icon: Compass,
  },
  {
    num: "03",
    title: "Design",
    description: "We create interactive Figma prototypes establishing a premium typography system, unified UI tokens, and design tokens.",
    icon: Paintbrush,
  },
  {
    num: "04",
    title: "Development",
    description: "Senior engineers build the codebase with clean typescript patterns, performant queries, and atomic component hierarchies.",
    icon: Terminal,
  },
  {
    num: "05",
    title: "Testing",
    description: "Rigorous unit, integration, and security checks are carried out to isolate anomalies and guarantee 99.9% uptime compliance.",
    icon: ShieldAlert,
  },
  {
    num: "06",
    title: "Launch",
    description: "Deploying to production CDNs (Vercel/AWS) using robust CI/CD actions, setting up monitoring databases and SSL setups.",
    icon: Rocket,
  },
  {
    num: "07",
    title: "Support",
    description: "Long-term operational partnership. We distribute security patches, database optimizations, and build feature iterations.",
    icon: HeartHandshake,
  },
];

export default function Process() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="process" className="py-12 sm:py-16 relative bg-[#030014] border-t border-white/[0.04]">
      {/* Background glowing blob */}
      <div className="glow-orb bottom-[10%] left-[10%] w-[380px] h-[380px] bg-indigo-500/5 animate-pulse-slow" />

      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4"
          >
            <span>Our Pipeline</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Our Development Process
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-base text-slate-400"
          >
            We use a rigorous, engineering-first pipeline to bring complex applications from raw concept to global scale with absolute speed and clarity.
          </motion.p>
        </div>

        {/* Staggered Vertical Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l border-white/10 pl-6 sm:pl-10 space-y-12 max-w-3xl mx-auto"
        >
          {/* Animated line highlighter */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent pointer-events-none" />

          {steps.map((step, idx) => {
            const IconComponent = step.icon;

            return (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className="relative group text-left"
              >
                {/* Timeline node */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-4 w-4 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-slate-950 border border-white/20 group-hover:border-indigo-400 group-hover:bg-indigo-950/80 transition-all duration-300">
                  <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-slate-500 group-hover:bg-indigo-400 transition-colors" />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/[0.04] transition-all duration-300 hover:border-white/[0.08] hover:bg-white/[0.03] flex gap-5 items-start">
                  <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-xl text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all duration-300 shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-slate-500 font-bold tracking-wider">
                      PHASE {step.num}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

