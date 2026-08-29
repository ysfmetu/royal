import HeroSection from "@/components/home/HeroSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import FieldWorkShowcase from "@/components/home/FieldWorkShowcase";
import WorkProcess from "@/components/home/WorkProcess";
import AboutPreview from "@/components/home/AboutPreview";
import GuidePreview from "@/components/home/GuidePreview";
import FaqSection from "@/components/home/FaqSection";
import ContactSection from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <FeaturedProjects />
      <FieldWorkShowcase />
      <WorkProcess />
      <AboutPreview />
      <GuidePreview />
      <FaqSection />
      <ContactSection />
    </>
  );
}
