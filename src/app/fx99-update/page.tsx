import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import { faqItems } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FX99 Update Guide – Version Checks & Safe Upgrades",
  description:
    "Find independent FX99 update guidance explaining how to check for newer Android packages without invented changelogs or fake version numbers.",
  path: "/fx99-update/",
});

export default function Fx99UpdatePage() {
  const faqs = faqItems.filter((item) =>
    ["check-updates", "how-install", "apk-safe"].includes(item.id),
  );

  return (
    <>
      <PageHero
        eyebrow="FX99 Update"
        title="FX99 update information and version guidance"
        description="How to approach FX99 APK updates responsibly when exact version history is not independently verified on this site."
        crumbs={[{ label: "Updates" }]}
        ctaLabel="Download FX99"
      />

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4 body-muted">
            <h2 className="heading-lg text-white">Version information status</h2>
            <p>
              This independent website does not currently have a verified FX99
              package version, release date or changelog sourced from an
              authoritative technical listing. Rather than inventing version
              numbers, we document the safe update process.
            </p>
            <p>
              When a verified version history becomes available, it can be added
              to this page with dates and notes. Until then, treat any version
              claims from unofficial mirrors as unverified.
            </p>
          </div>

          <div className="surface-card p-6">
            <h2 className="text-lg font-semibold text-white">Update instructions</h2>
            <ol className="mt-4 space-y-3 text-sm text-mist-300">
              <li>1. Open the trusted FX99 destination rather than a random mirror.</li>
              <li>2. Look for an official download or update action for Android.</li>
              <li>3. Compare the destination and filename carefully before installing.</li>
              <li>4. Install the update and re-check app permissions after opening.</li>
              <li>5. Remove unexpected packages that request unrelated sensitive access.</li>
            </ol>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ReferralButton>Download FX99</ReferralButton>
              <Link href="/fx99-download/" className="btn-secondary">
                Installation guide
              </Link>
              <Link href="/blog/how-to-update-fx99-apk-safely/" className="btn-secondary">
                Update blog guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-violet-500/10">
        <div className="container-page max-w-3xl">
          <div className="surface-card p-6">
            <h2 className="text-lg font-semibold text-white">Changelog</h2>
            <p className="mt-3 text-sm text-mist-300">
              No verified FX99 version history is published on this website at
              this time. Changelog entries will appear here only when actual
              release notes can be confirmed. Until then, follow the{" "}
              <Link href="/blog/how-to-update-fx99-apk-safely/" className="text-violet-300 underline-offset-2 hover:underline">
                safe update blog guide
              </Link>
              .
            </p>
          </div>
          <h2 className="heading-lg mt-10">Update FAQ</h2>
          <div className="mt-6">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <RelatedArticles pagePath="/fx99-update/" />
    </>
  );
}
