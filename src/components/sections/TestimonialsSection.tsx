import { Quote } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { LandingConfig } from "@/lib/landing-config";

type TestimonialsSectionProps = {
  config: LandingConfig;
};

export function TestimonialsSection({ config }: TestimonialsSectionProps) {
  if (config.testimonials.length === 0) {
    return null;
  }

  return (
    <section className="section-wrap py-16">
      <SectionHeader title={config.ui.sectionTitles.testimonials} />
      <div className="grid gap-4 md:grid-cols-2">
        {config.testimonials.map((testimonial) => (
          <article className="subtle-panel rounded-2xl p-7" key={`${testimonial.author}-${testimonial.role}`}>
            <Quote className="mb-6 text-[color:var(--color-accent)]" aria-hidden="true" size={30} />
            <p className="font-heading text-2xl leading-9">{testimonial.quote}</p>
            <div className="mt-6 text-sm text-[color:var(--color-muted)]">
              <p className="font-semibold text-[color:var(--color-text)]">{testimonial.author}</p>
              <p>{testimonial.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
