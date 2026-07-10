import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { LandingConfig } from "@/lib/landing-config";

type BenefitsSectionProps = {
  config: LandingConfig;
};

export function BenefitsSection({ config }: BenefitsSectionProps) {
  return (
    <section className="section-wrap py-16" id="benefits">
      <SectionHeader
        description={config.ui.sectionDescriptions.benefits}
        eyebrow={config.industry}
        title={config.ui.sectionTitles.benefits}
      />
      <div className="grid gap-4 md:grid-cols-3">
        {config.benefits.map((benefit) => (
          <article className="subtle-panel rounded-2xl p-6" key={benefit.title}>
            <CheckCircle2 className="mb-5 text-[color:var(--color-primary)]" aria-hidden="true" size={28} />
            <h3 className="font-heading text-2xl">{benefit.title}</h3>
            <p className="mt-3 leading-7 text-[color:var(--color-muted)]">{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

