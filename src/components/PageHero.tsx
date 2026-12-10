import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/Breadcrumbs";
import { ReferralButton } from "@/components/ReferralButton";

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
};

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  ctaLabel,
  secondaryHref,
  secondaryLabel,
}: PageHeroProps) {
  return (
    <header className="border-b border-violet-500/10 bg-hero-radial">
      <div className="container-page py-10 sm:py-12">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="heading-xl mt-3 max-w-3xl">{title}</h1>
        <p className="body-muted mt-4 max-w-2xl">{description}</p>
        {ctaLabel ? (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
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
