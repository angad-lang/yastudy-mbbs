import { Metadata } from "next";
import HeroSection from "./components/abroad/HeroSection";
import UniversitiesSection from "./components/abroad/UniversitiesSection";
import StatsSection from "./components/abroad/StatsSection";
import TestimonialsSection from "./components/abroad/TestimonialsSection";
import AdmissionProcess from "./components/abroad/AdmissionProcess";
import FaqSection from "./components/abroad/FaqSection";

export const metadata: Metadata = {
  title: "Yastudy MBBS | Study MBBS Abroad",
  description: "Discover international study abroad programs for a successful global career in medicine.",
  alternates: {
    canonical: "https://mbbs.yastudy.com/",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <UniversitiesSection />
      <StatsSection />
      <TestimonialsSection />
      <AdmissionProcess />
      <FaqSection />
    </main>
  );
}
