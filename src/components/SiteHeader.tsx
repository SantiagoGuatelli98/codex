import { MessageCircle } from "lucide-react";
import type { LandingConfig } from "@/lib/landing-config";
import { buildWhatsappUrl } from "@/lib/links";

type SiteHeaderProps = {
  config: LandingConfig;
};

export function SiteHeader({ config }: SiteHeaderProps) {
  const navItems = [
    { href: "#benefits", label: config.ui.nav.benefits },
    { href: "#services", label: config.ui.nav.services },
    { href: "#gallery", label: config.ui.nav.gallery },
    { href: "#faq", label: config.ui.nav.faq }
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[color:var(--color-border)] bg-[color-mix(in_srgb,var(--color-background)_88%,transparent)] backdrop-blur-xl">
      <div className="section-wrap flex min-h-20 items-center justify-between gap-4">
        <a className="focus-ring flex flex-col" href="#top">
          <span className="font-heading text-xl leading-none">{config.businessName}</span>
          <span className="mt-1 text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">
            {config.industry}
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-[color:var(--color-muted)] md:flex">
          {navItems.map((item) => (
            <a className="focus-ring transition hover:text-[color:var(--color-text)]" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-[color:var(--color-primary)] px-4 py-2 text-sm font-semibold text-[color:var(--color-primary-text)] transition hover:translate-y-[-1px] hover:shadow-lg"
          href={buildWhatsappUrl(config.whatsapp)}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircle aria-hidden="true" size={18} />
          <span className="hidden sm:inline">{config.ui.primaryCta}</span>
        </a>
      </div>
    </header>
  );
}

