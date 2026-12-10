import type { Metadata } from "next";
import { FaqSearch } from "@/components/FaqSearch";
import { PageHero } from "@/components/PageHero";
import { RelatedArticles } from "@/components/RelatedArticles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FX99 FAQ – APK, Login, Registration & Legal Questions",
  description:
    "Browse searchable FX99 FAQ answers covering APK information, Android installation, account access, updates and independent-site disclosures.",
  path: "/fx99-faq/",
});

export default function Fx99FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FX99 FAQ"
        title="Expanded FX99 questions and answers"
        description="Categorized, searchable FAQ content written for Pakistan-focused FX99 APK and account queries."
        crumbs={[{ label: "FAQ" }]}
        ctaLabel="Download FX99"
      />

      <section className="section-pad">
        <div className="container-page max-w-3xl">
          <FaqSearch />
        </div>
      </section>

      <RelatedArticles pagePath="/fx99-faq/" />
    </>
  );
}
