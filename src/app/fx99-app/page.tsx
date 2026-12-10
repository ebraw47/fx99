import type { Metadata } from "next";
import Link from "next/link";
import { AppInformation } from "@/components/AppInformation";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FeatureCards } from "@/components/FeatureCards";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import { faqItems } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "FX99 App Information for Android Users in Pakistan",
  description:
    "Read an independent FX99 app overview covering publicly described lobby areas, mobile access themes, eligibility reminders and useful next steps.",
  path: "/fx99-app/",
});

export default function Fx99AppPage() {
  const faqs = faqItems.filter((item) =>
    ["what-is-fx99-apk", "where-find-info", "official-site", "pakistan-legal"].includes(item.id),
  );

  return (
    <>
      <PageHero
        eyebrow="FX99 App"
        title="FX99 app overview and verified information themes"
        description="A dedicated app information page for visitors comparing FX99 APK search results with a clearer, independent overview."
        crumbs={[{ label: "FX99 App" }]}
        ctaLabel="Download FX99"
      />

      <section className="section-pad">
        <div className="container-page prose-block max-w-3xl space-y-4 body-muted">
          <h2 className="heading-lg text-white">What the FX99 app experience is about</h2>
          <p>
            FX99 is publicly presented as a mobile entertainment brand. Available
            materials describe a lobby that can include slots, live casino tables
            and sportsbook-style options, along with account access from mobile
            browsers and — when published by the operator — a dedicated Android
            application package.
          </p>
          <p>
            People in Pakistan often search for FX99 App or FX99 APK when they
            need orientation before visiting an external destination. Account
            funding and withdrawals are supported with JazzCash and EasyPaisa.
            This page focuses on that orientation role: what the brand
            communicates, what remains unverified, and where to continue for
            installation or account guides.
          </p>
          <p className="text-sm text-mist-400">{siteConfig.independenceNotice}</p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <ReferralButton>Download FX99</ReferralButton>
            <Link href="/fx99-download/" className="btn-secondary">
              Installation guide
            </Link>
            <Link href="/blog/fx99-apk-or-mobile-browser/" className="btn-secondary">
              APK vs browser
            </Link>
          </div>
        </div>
      </section>

      <FeatureCards />
      <AppInformation />

      <section className="section-pad border-t border-violet-500/10">
        <div className="container-page max-w-3xl">
          <h2 className="heading-lg">App FAQ</h2>
          <div className="mt-6">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <RelatedArticles pagePath="/fx99-app/" />
    </>
  );
}
