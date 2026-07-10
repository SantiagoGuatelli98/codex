import { SectionHeader } from "@/components/SectionHeader";
import type { LandingConfig } from "@/lib/landing-config";

type GallerySectionProps = {
  config: LandingConfig;
};

export function GallerySection({ config }: GallerySectionProps) {
  return (
    <section className="section-wrap py-16" id="gallery">
      <SectionHeader
        description={config.ui.sectionDescriptions.gallery}
        title={config.ui.sectionTitles.gallery}
      />
      <div className="grid gap-4 md:grid-cols-3">
        {config.gallery.map((image, index) => (
          <figure
            className={index === 0 ? "subtle-panel overflow-hidden rounded-2xl md:col-span-2" : "subtle-panel overflow-hidden rounded-2xl"}
            key={image.src}
          >
            <img
              alt={image.alt}
              className={index === 0 ? "h-[420px] w-full object-cover" : "h-[260px] w-full object-cover"}
              src={image.src}
            />
            {image.title ? (
              <figcaption className="border-t border-[color:var(--color-border)] px-5 py-4 font-semibold">
                {image.title}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}

