import { AudienceSection } from "@/components/home/AudienceSection";
import { CallToActionSection } from "@/components/home/CallToActionSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ImpactSection } from "@/components/home/ImpactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AudienceSection />
      <HowItWorksSection />
      <FeaturesSection />
      <ImpactSection />
      <CallToActionSection />
    </>
  );
}
