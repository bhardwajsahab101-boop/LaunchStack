"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  company: string;
  avatarInitials: string;
  rating: number;
  text: string;
  metric: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Aditya Goel",
    role: "Founder & CEO",
    company: "Brew & Co. Cafes",
    avatarInitials: "AG",
    rating: 5,
    text: "LaunchStack delivered our custom Cafe OS Point-of-Sale register under 5 weeks. The offline-sync functionality works flawlessly under 50ms latency. The UI looks incredibly premium and is extremely intuitive for our baristas.",
    metric: "Shipped POS in 5 weeks",
  },
  {
    name: "Sarah Jenkins",
    role: "CTO",
    company: "MedVitals Inc.",
    avatarInitials: "SJ",
    rating: 5,
    text: "We needed a secure, HIPAA-compliant dental records platform in record time. The LaunchStack team designed a dashboard system that looks like it cost ₹50 Lakhs+ to develop. Our clinican efficiency is up 40%.",
    metric: "40% Efficiency Increase",
  },
  {
    name: "Rajiv Nambiar",
    role: "Co-Founder",
    company: "SkillGrid Academy",
    avatarInitials: "RN",
    rating: 5,
    text: "Most agencies build spaghetti code that falls apart after handoff. LaunchStack delivered clean, typed, modular TypeScript structures with a fully mapped database schema. Direct Slack access to engineering was a game changer.",
    metric: "Zero Downtime Deploy",
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section id="testimonials" className="py-12 sm:py-16 relative bg-[#030014] border-t border-white/[0.04]">
      {/* Background glowing blob */}
      <div className="glow-orb top-[20%] right-[15%] w-[400px] h-[400px] bg-violet-600/5 animate-pulse-slow" />

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 mb-4"
          >
            <span>Client Reviews</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            Endorsed by Founders
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-base text-slate-400"
          >
            Don't take our word for it. Here is what leading startup operators and technology executives say about partnering with LaunchStack.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((test) => (
            <motion.div
              key={test.name}
              variants={itemVariants}
              className="glass rounded-2xl p-6 border border-white/[0.04] transition-all duration-300 hover:border-white/[0.08] hover:bg-white/[0.03] flex flex-col justify-between text-left group"
            >
              <div>
                {/* Stars and Rating */}
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm leading-relaxed text-slate-300 mb-6">
                  "{test.text}"
                </p>
              </div>

              {/* Client info footer */}
              <div className="border-t border-white/5 pt-4 mt-auto">
                <div className="flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-300 font-bold text-sm shrink-0">
                      {test.avatarInitials}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm leading-tight">{test.name}</h4>
                      <p className="text-[11px] text-slate-500 leading-normal">{test.role}, <span className="text-slate-400 font-medium">{test.company}</span></p>
                    </div>
                  </div>
                </div>

                {/* Metric Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-400 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{test.metric}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
