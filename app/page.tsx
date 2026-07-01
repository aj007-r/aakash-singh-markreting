import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import CaseStudies from "@/components/CaseStudies";
import ResultsCounter from "@/components/ResultsCounter";
import Testimonials from "@/components/Testimonials";
import Skills from "@/components/Skills";
import Industries from "@/components/Industries";
import Blog from "@/components/Blog";
import Resources from "@/components/Resources";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <CaseStudies />
        <ResultsCounter />
        <Testimonials />
        <Skills />
        <Industries />
        <Blog />
        <Resources />
        <FAQ />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
