import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { LandingConfig } from "@/lib/landing-config";

type ServicesSectionProps = {
  config: LandingConfig;
};

export function ServicesSection({ config }: ServicesSectionProps) {
  return (
    <section className="section-wrap py-16" id="services">
      <SectionHeader
        description={config.ui.sectionDescriptions.services}
        title={config.ui.sectionTitles.services}
      />
      <div className="divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)]">
        {config.services.map((service) => (
          <article className="grid gap-5 py-8 md:grid-cols-[0.6fr_1fr_auto] md:items-center" key={service.title}>
            <h3 className="font-heading text-3xl">{service.title}</h3>
            <p className="max-w-2xl leading-8 text-[color:var(--color-muted)]">{service.description}</p>
            <ArrowUpRight className="hidden text-[color:var(--color-accent)] md:block" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}

