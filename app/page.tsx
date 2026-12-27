import type { Metadata } from "next";
import Navbar from "./components/navbar/navbar";
import Hero from "./components/hero/hero";
import Service from "./components/service/service";
import Projects from "./components/Projects/projects";
import LumeFlowHighlight from "./components/LumeFlowHighlight/lumeflow-highlight";
import Process from "./components/Process/process";
import TechStack from "./components/TechStack/techstack";
import CaseStudies from "./components/CaseStudies/casestudies";
import Testimonials from "./components/Testimonials/testimonials";
import Founder from "./components/Founder/founder";
import FAQ from "./components/FAQ/faq";
import Cta from "./components/CTA/cta";
import Footer from "./components/Footer/footer";

export const metadata: Metadata = {
  title: "LaunchStack | Software Engineering, Vertical SaaS & AI Creative Studio",
  description:
    "LaunchStack builds DentalOS, SchoolOS, custom SaaS applications, and AI-assisted UGC video advertisements for growing brands.",
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LaunchStack",
  url: "https://launchstack.in",
  email: "official.launchstack@gmail.com",
  description:
    "Independent software engineering studio building vertical SaaS platforms (DentalOS and SchoolOS) and AI-assisted UGC video advertising.",
};

export default function Page() {
  return (
    <div className="bg-[#09090B] text-[#F5F2EB] min-h-screen overflow-x-hidden flex flex-col font-sans selection:bg-[#C9A24D]/30 selection:text-[#F5F2EB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <LumeFlowHighlight />
        <Service />
        <Process />
        <TechStack />
        <CaseStudies />
        <Testimonials />
        <Founder />
        <FAQ />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
