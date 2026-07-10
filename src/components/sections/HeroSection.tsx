import { ArrowDown, MessageCircle } from "lucide-react";
import type { LandingConfig } from "@/lib/landing-config";
import { buildWhatsappUrl } from "@/lib/links";

type HeroSectionProps = {
  config: LandingConfig;
};

export function HeroSection({ config }: HeroSectionProps) {
  const heroImage = config.gallery[0];

  return (
    <section className="section-wrap grid min-h-[calc(100vh-80px)] items-center gap-10 py-16 lg:grid-cols-[1.02fr_0.98fr]" id="top">
      <div className="max-w-3xl">
        <p className="mb-5 inline-flex rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-2 text-sm font-semibold text-[color:var(--color-primary)]">
          {config.ui.badge}
        </p>
        <h1 className="font-heading text-5xl leading-[0.96] text-[color:var(--color-text)] md:text-7xl">
          {config.slogan}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--color-muted)] md:text-xl">
          {config.shortDescription}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-primary)] px-6 py-3 font-semibold text-[color:var(--color-primary-text)] transition hover:translate-y-[-2px] hover:shadow-xl"
            href={buildWhatsappUrl(config.whatsapp)}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={20} />
            {config.ui.primaryCta}
          </a>
          <a
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-6 py-3 font-semibold text-[color:var(--color-text)] transition hover:translate-y-[-2px]"
            href="#gallery"
          >
            <ArrowDown aria-hidden="true" size={20} />
            {config.ui.secondaryCta}
          </a>
        </div>
      </div>

      {heroImage ? (
        <div className="relative">
          <div className="absolute left-0 top-0 h-20 w-20 border-l-2 border-t-2 border-[color:var(--color-accent)] md:-left-6 md:-top-6 md:h-24 md:w-24" />
          <div className="subtle-panel overflow-hidden rounded-[2rem]">
            <img
              alt={heroImage.alt}
              className="h-[420px] w-full object-cover md:h-[560px]"
              src={heroImage.src}
            />
          </div>
          {heroImage.title ? (
            <p className="absolute bottom-5 left-5 rounded-full bg-[color-mix(in_srgb,var(--color-surface)_88%,transparent)] px-4 py-2 text-sm font-semibold backdrop-blur">
              {heroImage.title}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
