import { SectionHeader } from "@/components/SectionHeader";
import type { LandingConfig } from "@/lib/landing-config";

type FaqSectionProps = {
  config: LandingConfig;
};

export function FaqSection({ config }: FaqSectionProps) {
  return (
    <section className="section-wrap py-16" id="faq">
      <SectionHeader title={config.ui.sectionTitles.faq} />
      <div className="grid gap-4">
        {config.faqs.map((faq) => (
          <details
            className="subtle-panel group rounded-2xl p-6 open:bg-[color-mix(in_srgb,var(--color-surface)_82%,var(--color-accent))]"
            key={faq.question}
          >
            <summary className="cursor-pointer list-none font-heading text-2xl">
              {faq.question}
            </summary>
            <p className="mt-4 max-w-3xl leading-8 text-[color:var(--color-muted)]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

