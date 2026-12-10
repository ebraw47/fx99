import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { FX99_REFERRAL_URL } from "@/config/referral";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description:
    "Transparent disclosure of FX99 referral links used on this independent informational website.",
  path: "/affiliate-disclosure/",
});

export default function AffiliateDisclosurePage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Affiliate disclosure"
        description="How referral links work on this website and what that means for visitors."
        crumbs={[{ label: "Affiliate Disclosure" }]}
      />

      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-5 body-muted">
          <p>
            Some links on this website are referral links. If you click a primary
            CTA such as “Download FX99”, “Play FX99”, or referral buttons inside
            blog articles (including the separate Win804 guide) and later register
            or take a qualifying action on the destination platform, this website
            may earn a commission at no additional cost to you beyond the
            destination’s own pricing and terms.
          </p>
          <p>
            Referral destinations open in a new browser tab and use{" "}
            <code className="text-violet-300">rel=&quot;sponsored noopener noreferrer&quot;</code>{" "}
            for safer external linking and clearer commercial signaling.
          </p>
          <p>
            The referral URL is managed in one configuration file so it can be
            updated without hunting through every page. Current configured value:
          </p>
          <p className="surface-card break-all px-4 py-3 text-sm text-violet-200">
            {FX99_REFERRAL_URL}
          </p>
          <p>
            Replace the placeholder with your live referral destination before
            publishing. Do not disguise referral destinations as organic
            navigation.
          </p>
          <ReferralButton>Download FX99</ReferralButton>
        </div>
      </section>
    </>
  );
}
