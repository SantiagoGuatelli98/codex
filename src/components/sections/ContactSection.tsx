import { Instagram, Mail, MapPin, MessageCircle, Phone, Timer } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import type { LandingConfig } from "@/lib/landing-config";
import { buildWhatsappUrl } from "@/lib/links";

type ContactSectionProps = {
  config: LandingConfig;
};

export function ContactSection({ config }: ContactSectionProps) {
  const contactItems = [
    { icon: Phone, label: config.ui.contactLabels.phone, value: config.contact.phone },
    { icon: Mail, label: config.ui.contactLabels.email, value: config.contact.email },
    { icon: MapPin, label: config.ui.contactLabels.address, value: config.contact.address },
    { icon: Timer, label: config.ui.contactLabels.hours, value: config.contact.hours },
    { icon: Instagram, label: config.ui.contactLabels.instagram, value: config.instagram.handle, href: config.instagram.url }
  ];

  return (
    <section className="section-wrap py-20" id="contact">
      <div className="subtle-panel grid gap-8 rounded-[2rem] p-7 md:grid-cols-[0.95fr_1.05fr] md:p-10">
        <div>
          <SectionHeader
            description={config.ui.sectionDescriptions.contact}
            title={config.ui.sectionTitles.contact}
          />
          <a
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-primary)] px-6 py-3 font-semibold text-[color:var(--color-primary-text)] transition hover:translate-y-[-2px] hover:shadow-xl"
            href={buildWhatsappUrl(config.whatsapp)}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={20} />
            {config.ui.primaryCta}
          </a>
        </div>

        <div className="grid gap-3">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-start gap-4 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-background)] p-4">
                <Icon className="mt-1 text-[color:var(--color-accent)]" aria-hidden="true" size={22} />
                <div>
                  <p className="text-sm font-semibold text-[color:var(--color-muted)]">{item.label}</p>
                  <p className="mt-1 font-semibold">{item.value}</p>
                </div>
              </div>
            );

            return item.href ? (
              <a className="focus-ring" href={item.href} key={item.label} rel="noreferrer" target="_blank">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

