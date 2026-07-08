"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Check,
  Users,
  Calendar,
  Activity,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  TrendingUp,
  Clock,
  Phone,
  Heart,
  UploadCloud,
  HeadphonesIcon
} from "lucide-react";
import Navbar from "../components/navbar/navbar";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function DentalOSPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [formData, setFormData] = useState({ name: "", mobile: "", clinic: "" });

  const openForm = (plan: string) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello LaunchStack!\nI would like to start my free trial for Dental OS.\n\n*Name:* ${formData.name}\n*Clinic:* ${formData.clinic}\n*Mobile:* ${formData.mobile}\n*Plan:* ${selectedPlan}`;
    const url = `https://wa.me/918950817515?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-clip">
      <Navbar />

      {/* SECTION 1: Hero */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 max-w-7xl mx-auto px-6">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="max-w-xl z-10"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              LaunchStack Dental OS
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
              Dental Clinic Management Software for <span className="text-indigo-500">Modern Practices</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg text-slate-400 mb-8 leading-relaxed">
              All-in-one platform to manage your patients, appointments, treatments, billing, staff and grow your dental clinic successfully.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="#pricing" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 text-white font-semibold text-base hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20 transition-all">
                Request Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#tour" className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl bg-transparent text-indigo-400 font-semibold text-base border border-indigo-500/30 hover:border-indigo-500/60 hover:bg-indigo-500/5 transition-all">
                View Live Preview
                <ExternalLink className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div variants={fadeIn} className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-300">
              {[
                "Easy to Use",
                "Secure & Reliable",
                "Save Time",
                "Grow Revenue"
              ].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {item}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:-mr-12 xl:-mr-32 z-10"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#0B1120]">
              {/* Fake browser top bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#0F172A] border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <Image 
                src="/dashboard.png" 
                alt="Dashboard Mockup" 
                width={1200}
                height={800}
                className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: 6 Cards Grid */}
      <section className="py-24 border-t border-white/5 bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Everything You Need to Run Your Clinic Effortlessly</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {[
              { icon: Users, color: "text-purple-400", bg: "bg-purple-400/10", title: "Patient Management", desc: "Store and manage patient records, treatment history and documents in one secure place." },
              { icon: Calendar, color: "text-blue-400", bg: "bg-blue-400/10", title: "Appointment Scheduling", desc: "Smart calendar view, easy booking, rescheduling and appointment tracking." },
              { icon: Activity, color: "text-amber-400", bg: "bg-amber-400/10", title: "Treatment Tracking", desc: "Maintain complete treatment plans, tooth-wise procedures and clinical notes." },
              { icon: CreditCard, color: "text-emerald-400", bg: "bg-emerald-400/10", title: "Billing & Invoicing", desc: "Generate invoices, track payments, outstanding dues and clinic revenue effortlessly." },
              { icon: MessageSquare, color: "text-rose-400", bg: "bg-rose-400/10", title: "WhatsApp Reminders", desc: "Automated WhatsApp notifications for appointments, follow-ups and payments." },
              { icon: ShieldCheck, color: "text-indigo-400", bg: "bg-indigo-400/10", title: "Staff Management", desc: "Add doctors, receptionists and manage roles with secure login access." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}
                className="bg-[#0F172A] p-6 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors flex flex-col items-start"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${feature.bg}`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Product Screenshots */}
      <section id="tour" className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Powerful Features. Beautiful Interface.</h2>
            <p className="text-slate-400">Take a look at how LaunchStack Dental OS works.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Complete Dashboard", desc: "Overview of appointments, revenue, outstanding payments and daily activity at a glance.", img: "/dashboard.png" },
              { title: "Patient Profile", desc: "Detailed patient information with treatment history, invoices, payments and timeline.", img: "/patients.png" },
              { title: "Calendar View", desc: "Monthly calendar to manage all appointments and doctor schedules easily.", img: "/appointments.png" },
              { title: "Staff Management", desc: "Create staff accounts, assign roles and manage access for your entire clinic team.", img: "/dashboard.png" },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                className="bg-[#0B1120] rounded-2xl border border-white/5 overflow-hidden flex flex-col"
              >
                <div className="h-48 relative bg-slate-800 border-b border-white/5 overflow-hidden">
                  <Image src={item.img} alt={item.title} fill className="object-cover object-top opacity-80 hover:opacity-100 transition-all duration-500 hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Choose Us (Split) */}
      <section className="py-24 bg-[#0B1120] border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1fr_1.5fr] gap-12 items-center">
            
            {/* Left Col */}
            <div>
              <div className="inline-block mb-4 px-3 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-bold tracking-wider uppercase">
                Why Choose Us
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Built for Dentists.<br/>Designed for Efficiency.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                We understand the daily challenges of dental practices and provide the right tools to save time, improve patient care and grow your business.
              </p>
            </div>

            {/* Middle Col (List) */}
            <div className="space-y-5">
              {[
                "Save 5+ Hours Every Week",
                "Reduce No-Shows with Reminders",
                "Track Every Treatment & Payment",
                "Make Data-Driven Decisions",
                "100% Secure & Reliable"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <span className="text-slate-300 font-medium">{text}</span>
                </div>
              ))}
            </div>

            {/* Right Col (Image + Stats) */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] bg-slate-800">
                <Image src="/dentist.png" alt="Dentist" fill className="object-cover" />
              </div>

              {/* Floating Stat 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                className="absolute top-6 -left-8 md:-left-12 bg-[#0F172A] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-4"
              >
                <div>
                  <div className="text-lg font-bold text-white">₹9,366</div>
                  <div className="text-xs text-slate-400">Revenue Today</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
              </motion.div>

              {/* Floating Stat 2 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
                className="absolute top-1/4 -right-6 md:-right-10 bg-[#0F172A] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">14</div>
                  <div className="text-xs text-slate-400">Appointments</div>
                </div>
              </motion.div>

              {/* Floating Stat 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.7 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#0F172A] border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3 w-max"
              >
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">7</div>
                  <div className="text-xs text-slate-400">Pending Appointments</div>
                </div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: Pricing */}
      <section id="pricing" className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Simple, Transparent Pricing</h2>
            <p className="text-slate-400">Choose the plan that's right for your clinic.</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 items-start">
            
            {/* Starter */}
            <div className="bg-[#0B1120] border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">Starter</h3>
              <p className="text-xs text-slate-400 mb-6">Perfect for individual clinics</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-white">₹999</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Up to 3 Staff Accounts</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Patients</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Appointment Management</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Basic Reports</li>
              </ul>
              <button onClick={() => openForm("Starter")} className="w-full py-3 rounded-lg border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-colors">
                Start Free Trial
              </button>
            </div>

            {/* Professional */}
            <div className="bg-[#0B1120] border-2 border-indigo-500 rounded-2xl p-8 relative transform md:-translate-y-4 shadow-xl shadow-indigo-500/10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Professional</h3>
              <p className="text-xs text-slate-400 mb-6">Best for growing clinics</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-white">₹1,999</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited Staff Accounts</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Treatment & Billing</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> WhatsApp Reminders</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Advanced Reports</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority Support</li>
              </ul>
              <button onClick={() => openForm("Professional")} className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors">
                Start Free Trial
              </button>
            </div>

            {/* Enterprise */}
            <div className="bg-[#0B1120] border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-colors">
              <h3 className="text-xl font-bold text-white mb-1">Enterprise</h3>
              <p className="text-xs text-slate-400 mb-6">For multi-clinic & large practices</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-3xl font-bold text-white">Custom</span>
              </div>
              <ul className="space-y-4 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Multi-Clinic Management</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Custom Features</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Dedicated Account Manager</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Priority Support</li>
              </ul>
              <button onClick={() => openForm("Enterprise")} className="w-full py-3 rounded-lg border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-colors">
                Contact Us
              </button>
            </div>

            {/* Start Free Demo Info Box */}
            <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-2xl p-8 flex flex-col justify-center h-full">
              <h3 className="text-xl font-bold text-indigo-400 mb-3">Start Your Free Demo</h3>
              <p className="text-sm text-slate-400 mb-6">See how LaunchStack Dental OS can transform your clinic operations.</p>
              <ul className="space-y-3 mb-8 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> No Credit Card Required</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> Full Feature Access</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-400" /> 14 Days Free Trial</li>
              </ul>
              <button onClick={() => openForm("Demo Request")} className="w-full py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors mb-4 flex justify-center items-center gap-2">
                <Activity className="w-4 h-4" /> Book a Free Demo
              </button>
              <p className="text-xs text-center text-slate-400 flex items-center justify-center gap-1">
                <Phone className="w-3 h-3" /> or Call us at <span className="font-bold text-slate-300">+91 12345 67890</span>
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: Trusted By (Footer Top) */}
      <section className="py-16 border-t border-white/5 bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-center text-2xl font-bold text-white mb-12">Trusted by Dental Professionals</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Secure & Compliant</h4>
                <p className="text-xs text-slate-400">Your data is safe with enterprise-grade security</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                <UploadCloud className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Easy Migration</h4>
                <p className="text-xs text-slate-400">We help you move your data from spreadsheets easily</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0">
                <HeadphonesIcon className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Reliable Support</h4>
                <p className="text-xs text-slate-400">Our support team is always here to help you</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">Made in India</h4>
                <p className="text-xs text-slate-400">Built with <span className="text-rose-500">♥</span> for Indian Dental Clinics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1120]/80 backdrop-blur-sm px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0F172A] border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Start Free Trial</h3>
            <p className="text-sm text-slate-400 mb-6">You have selected the <span className="text-indigo-400 font-semibold">{selectedPlan}</span> plan. Fill out the details to proceed to WhatsApp.</p>
            
            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Your Name</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#0B1120] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" placeholder="Dr. John Doe" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Clinic Name</label>
                <input required type="text" value={formData.clinic} onChange={(e) => setFormData({...formData, clinic: e.target.value})} className="w-full bg-[#0B1120] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" placeholder="Smile Dental Care" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Mobile Number</label>
                <input required type="tel" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="w-full bg-[#0B1120] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" placeholder="+91 98765 43210" />
              </div>
              
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-lg border border-white/10 text-slate-300 font-medium hover:bg-white/5 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors">
                  Continue
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
