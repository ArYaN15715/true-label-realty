import { useEffect, useState } from "react";
import { Layout } from "./components/Layout";
import { PropertyModal } from "./components/PropertyModal";
import { CTASection } from "./sections/CTASection";
import { ClientExperience } from "./sections/ClientExperience";
import { ConstructionExperience } from "./sections/ConstructionExperience";
import { EditorialShowcase } from "./sections/EditorialShowcase";
import { FeaturedProperties } from "./sections/FeaturedProperties";
import { HeroSection } from "./sections/HeroSection";
import { LifestyleSection } from "./sections/LifestyleSection";
import { LocationMap } from "./sections/LocationMap";
import { ProcessTimeline } from "./sections/ProcessTimeline";
import { WhyTrueLabel } from "./sections/WhyTrueLabel";
import type { Property } from "./types";

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToProperties = () => {
    const el = document.querySelector("#properties");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Layout>
      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          width: `${scrollProgress}%`,
          background: "oklch(0.62 0.10 68)",
          zIndex: 9999,
          transition: "width 0.1s linear",
          pointerEvents: "none",
        }}
      />
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
      <HeroSection onViewProperties={scrollToProperties} />
      <EditorialShowcase />
      <FeaturedProperties onSelectProperty={setSelectedProperty} />
      <WhyTrueLabel />
      <ConstructionExperience />
      <ClientExperience />
      <ProcessTimeline />
      <LifestyleSection />
      <LocationMap />
      <CTASection />
    </Layout>
  );
}
