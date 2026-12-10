import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ReferralButton } from "@/components/ReferralButton";

type BrandImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  rounded?: boolean;
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  /** Primary referral CTA shown in the first viewport. */
  ctaLabel?: string;
  /** Optional secondary in-page link under the CTA. */
  secondaryHref?: string;
  secondaryLabel?: string;
  /** Optional brand marks shown with the CTA (e.g. Win804 icon + logo). */
  brandImages?: BrandImage[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  ctaLabel,
  secondaryHref,
  secondaryLabel,
  brandImages,
}: PageHeroProps) {
  return (
    <header className="border-b border-violet-500/10 bg-hero-radial">
      <div className="container-page py-8 sm:py-10">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="heading-xl mt-3 max-w-3xl">{title}</h1>
        <p className="body-muted mt-3 max-w-2xl">{description}</p>

        {brandImages?.length ? (
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {brandImages.map((image) => (
              <div key={image.src} className="surface-card inline-flex p-3">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width || 120}
                  height={image.height || 120}
                  className={
                    image.rounded
                      ? "h-20 w-20 rounded-2xl object-cover sm:h-24 sm:w-24"
                      : "h-auto w-full max-w-[240px] object-contain sm:max-w-[300px]"
                  }
                  priority
                  unoptimized
                />
              </div>
            ))}
          </div>
        ) : null}

        {ctaLabel ? (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ReferralButton>{ctaLabel}</ReferralButton>
            {secondaryHref && secondaryLabel ? (
              <Link href={secondaryHref} className="btn-secondary">
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
