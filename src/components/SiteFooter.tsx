import type { LandingConfig } from "@/lib/landing-config";

type SiteFooterProps = {
  config: LandingConfig;
};

export function SiteFooter({ config }: SiteFooterProps) {
  return (
    <footer className="border-t border-[color:var(--color-border)] py-8">
      <div className="section-wrap flex flex-col gap-3 text-sm text-[color:var(--color-muted)] md:flex-row md:items-center md:justify-between">
        <p>{config.ui.footerText}</p>
        <p>{config.businessName}</p>
      </div>
    </footer>
  );
}

