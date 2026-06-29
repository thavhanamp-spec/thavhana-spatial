import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import AboutHero from "@/components/about/AboutHero";
import ProfessionalJourney from "@/components/about/ProfessionalJourney";
import CTA from "@/components/home/CTA";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <AboutHero />
        <ProfessionalJourney />
        <CTA />
      </main>

      <Footer />
    </>
  );
}