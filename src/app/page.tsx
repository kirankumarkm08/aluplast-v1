import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/ui/floating-actions";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroductionSection } from "@/components/sections/introduction-section";
import { ProcessSection } from "@/components/sections/process-section";
import { WindowExperience } from "@/components/sections/window-experience";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { LightFeatureSection } from "@/components/sections/light-feature-section";
import { PerformanceSection } from "@/components/sections/performance-section";
import { ChoiceSection } from "@/components/sections/choice-section";
import { ConfiguratorPreview } from "@/components/sections/configurator-preview";
import { SlidingDoorSection } from "@/components/sections/sliding-door-section";
import { ProductRange } from "@/components/sections/product-range";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { BusinessCta } from "@/components/sections/business-cta";
import { ConsultationForm } from "@/components/sections/consultation-form";
import { ContactStrip } from "@/components/sections/contact-strip";

const TITLE = "uPVC Casement Windows in India | Veer Windows IDEAL Systems";
const DESCRIPTION =
  "Premium uPVC casement windows from Veer Windows: IDEAL 2000 and IDEAL 4000 systems engineered for thermal comfort, weather protection and quiet interiors.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <HeroSection />
        <IntroductionSection />
        <ProcessSection />
        <WindowExperience />
        <BenefitsSection />
        <LightFeatureSection />
        <PerformanceSection />
        <ChoiceSection />
        <ConfiguratorPreview />
        <SlidingDoorSection />
        <ProductRange />
        <ProjectGallery />
        <BusinessCta />
        <ConsultationForm />
        <ContactStrip />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
