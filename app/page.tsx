import Navbar from "./components/navbar/navbar";
import Hero from "./components/hero/hero";
import Service from "./components/service/service";
import Projects from "./components/Projects/projects";
import Process from "./components/Process/process";
import TechStack from "./components/TechStack/techstack";
import CaseStudies from "./components/CaseStudies/casestudies";
import Founder from "./components/Founder/founder";
import Testimonials from "./components/Testimonials/testimonials";
import FAQ from "./components/FAQ/faq";
import Cta from "./components/CTA/cta";
import Footer from "./components/Footer/footer";

export default function Page() {
  return (
    <div className="bg-[#030014] text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Service />
      <Projects/>
      <Process />
      <TechStack />
      <CaseStudies />
      <Founder />
      <Testimonials />
      <FAQ />
      <Cta />
      <Footer />
    </div>
  );
}

