import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { LandingConfig } from "@/lib/landing-config";

type LandingPageProps = {
  config: LandingConfig;
};

export function LandingPage({ config }: LandingPageProps) {
  const styles = {
    "--color-background": config.colors.background,
    "--color-surface": config.colors.surface,
    "--color-text": config.colors.text,
    "--color-muted": config.colors.muted,
    "--color-primary": config.colors.primary,
    "--color-primary-text": config.colors.primaryText,
    "--color-accent": config.colors.accent,
    "--color-border": config.colors.border,
    "--font-heading": config.typography.heading,
    "--font-body": config.typography.body
  } as React.CSSProperties;

  return (
    <main className="landing-shell" style={styles}>
      <SiteHeader config={config} />
      <HeroSection config={config} />
      <BenefitsSection config={config} />
      <ServicesSection config={config} />
      <TestimonialsSection config={config} />
      <GallerySection config={config} />
      <FaqSection config={config} />
      <ContactSection config={config} />
      <SiteFooter config={config} />
    </main>
  );
}

