import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Industries from "@/components/home/Industries";
import WhyUs from "@/components/home/WhyUs";
import Services from "@/components/home/Services";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <Industries />
        <WhyUs />
        <Services />
        <CTA />
      </main>

      <Footer />
    </>
  );
}