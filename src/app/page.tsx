import Navbar from "@/components/Navbar";
import SectionIndicator from "@/components/SectionIndicator";
import HeroSection from "@/components/HeroSection";
import AccommodationSection from "@/components/AccommodationSection";
import WellnessSection from "@/components/WellnessSection";
import GastronomySection from "@/components/GastronomySection";
import EventsSection from "@/components/EventsSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="relative bg-background min-h-screen">
      <Navbar />
      <SectionIndicator />

      <HeroSection />
      <AccommodationSection />
      <WellnessSection />
      <GastronomySection />
      <EventsSection />
      <FooterSection />
    </main>
  );
}
