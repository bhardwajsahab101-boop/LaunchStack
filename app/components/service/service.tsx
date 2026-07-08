"use client";

import { motion as m } from "framer-motion";
import { Layers, Rocket, Monitor, Briefcase, BarChart3, Cpu, Activity, ArrowUpRight } from "lucide-react";

type ServiceItem = {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  gridSpan: string;
  highlight?: boolean;
};

const services: ServiceItem[] = [
  {
    icon: Rocket,
    title: "MVP Development",
    description: "Launch and validate your startup idea in weeks, not months. We build highly optimized, production-ready Minimum Viable Products designed to convert users and pitch to investors.",
    gridSpan: "md:col-span-2",
    highlight: true,
  },
  {
    icon: Layers,
    title: "SaaS Development",
    description: "Full-scale multi-tenant Software-as-a-Service applications with secure Stripe subscription matrices, customized organization accounts, and scalable databases.",
    gridSpan: "md:col-span-1",
  },
  {
    icon: Monitor,
    title: "Web Applications",
    description: "Ultra-fast Next.js and React client-side applications built with clean code and smooth micro-interactions that will delight your users.",
    gridSpan: "md:col-span-1",
  },
  {
    icon: BarChart3,
    title: "Dashboard Development",
    description: "Beautiful, interactive analytical interfaces, reporting tools, and business intelligence panels. Visualize real-time operations and data flow seamlessly.",
    gridSpan: "md:col-span-2",
    highlight: true,
  },
  {
    icon: Briefcase,
    title: "Internal Business Tools",
    description: "Tailored operations platforms, inventory systems, CRM panels, and administrative hubs designed to remove manual inefficiencies from your business workflows.",
    gridSpan: "md:col-span-1",
  },
  {
    icon: Cpu,
    title: "API Development",
    description: "High-performance, secure, and documented REST or GraphQL APIs. Connect databases, external web services, and mobile clients with microsecond response times.",
    gridSpan: "md:col-span-1",
  },
  {
    icon: Activity,
    title: "Deployment & Maintenance",
    description: "Zero-downtime server migrations, CI/CD pipelines, AWS/Vercel serverless configurations, and persistent system monitoring to prevent any crashes.",
    gridSpan: "md:col-span-2",
  },
];

export default function Service() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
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
    <section id="services" className="py-12 sm:py-16 relative bg-[#030014] border-t border-white/[0.04]">
      {/* Background radial glow */}
      <div className="glow-orb top-[20%] left-[5%] w-[450px] h-[450px] bg-indigo-500/5 animate-pulse-slow" />
      <div className="glow-orb bottom-[20%] right-[5%] w-[450px] h-[450px] bg-violet-500/5 animate-pulse-slow" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <m.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4"
          >
            <span>Our Expertise</span>
          </m.div>
          <m.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            What We Build For You
          </m.h2>
          <m.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-base text-slate-400"
          >
            From early-stage MVPs to complex SaaS systems. We combine world-class engineering with premium design patterns to create products that scale.
          </m.p>
        </div>

        {/* Bento Grid */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <m.div
                key={service.title}
                variants={itemVariants}
                className={`glass glass-hover rounded-2xl p-6 lg:p-8 flex flex-col justify-between relative overflow-hidden group border border-white/[0.04] transition-all duration-300 hover:-translate-y-0.5 ${
                  service.gridSpan
                } ${
                  service.highlight
                    ? "bg-gradient-to-br from-white/[0.03] to-indigo-500/[0.02]"
                    : ""
                }`}
              >
                {/* Accent glow corner */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <div className="inline-flex items-center justify-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 transition-all duration-300 mb-6">
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2.5 flex items-center gap-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between text-xs text-indigo-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more about this</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}

