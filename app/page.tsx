import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Industries from "@/components/home/Industries";
import WhyUs from "@/components/home/WhyUs";
import Services from "@/components/home/Services";
import CTA from "@/components/home/CTA";
import Portfolio from "@/components/home/Portfolio";
import PublicationsPreview from "@/components/home/PublicationsPreview";
import GlobalReach from "@/components/home/GlobalReach";
import ExpertiseMetrics from "@/components/home/ExpertiseMetrics";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <ExpertiseMetrics />
        <Stats />
        <Industries />
        <WhyUs />
        <Services />
        <Portfolio />
        <GlobalReach />
        <PublicationsPreview />
        <CTA />
        
      </main>

      <Footer />
    </>
  );
}