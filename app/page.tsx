import Background3D from "@/app/components/Background3D";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Skills from "@/app/components/Skills";
import Services from "@/app/components/Services";
import Projects from "@/app/components/Projects";
import Experience from "@/app/components/Experience";
import Testimonials from "@/app/components/Testimonials";
import Statistics from "@/app/components/Statistics";
import Process from "@/app/components/Process";
import TechStack from "@/app/components/TechStack";
import Certifications from "@/app/components/Certifications";
import Awards from "@/app/components/Awards";
import OpenSource from "@/app/components/OpenSource";
import BlogSection from "@/app/components/BlogSection";
import Resume from "@/app/components/Resume";
import Contact from "@/app/components/Contact";
import FAQ from "@/app/components/FAQ";
import CTA from "@/app/components/CTA";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <main id="top" itemScope itemType="https://schema.org/WebPage">
      <Background3D />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <Testimonials />
      <Statistics />
      <Process />
      <TechStack />
      <Certifications />
      <Awards />
      <OpenSource />
      <BlogSection />
      <Resume />
      <Contact />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
