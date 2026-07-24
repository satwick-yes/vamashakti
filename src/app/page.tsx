import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EmpowermentScrollytelling from "@/components/EmpowermentScrollytelling";
import StatsSection from "@/components/StatsSection";
import ProgramsSection from "@/components/ProgramsSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PartnersSection from "@/components/PartnersSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <EmpowermentScrollytelling />
      <StatsSection />
      <ProgramsSection />
      <TeamSection />
      <TestimonialsSection />
      <PartnersSection />
      <CTASection />
      <Footer />
    </main>
  );
}

