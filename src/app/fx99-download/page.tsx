import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { InstallationGuide } from "@/components/InstallationGuide";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import { appInfo } from "@/config/app-info";
import { faqItems } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "FX99 Download & Android Installation Guide (Pakistan)",
  description:
    "Learn how FX99 Android installation generally works, what security checks matter, and why this independent site does not host or certify APK files.",
  path: "/fx99-download/",
});

export default function Fx99DownloadPage() {
  const faqs = faqItems.filter((item) =>
    ["how-install", "android-requirements", "apk-safe", "referral-links"].includes(item.id),
  );

  return (
    <>
      <PageHero
        eyebrow="FX99 Download"
        title="FX99 download information and Android installation guidance"
        description="Practical installation considerations for FX99 APK searches in Pakistan — without fake download counters or unsupported safety claims."
        crumbs={[{ label: "Download Guide" }]}
        ctaLabel="Download FX99"
      />

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 body-muted">
            <h2 className="heading-lg text-white">Supported device information</h2>
            <p>
              FX99 materials describe mobile access as a primary path. A
              dedicated Android APK may be offered by the operator at certain
              times. Exact device compatibility — minimum Android version,
              storage needs and architecture support — has not been independently
              verified here.
            </p>
            <p>
              Before installing anything, confirm that your phone can install
              apps from the chosen source and that you are comfortable with the
              destination URL. This website does not distribute APK binaries. For
              a deeper checklist, read the{" "}
              <Link href="/blog/fx99-apk-android-safety-checklist/" className="text-violet-300 underline-offset-2 hover:underline">
                FX99 APK Android safety checklist
              </Link>{" "}
              and the{" "}
              <Link href="/blog/fx99-apk-or-mobile-browser/" className="text-violet-300 underline-offset-2 hover:underline">
                APK vs mobile browser guide
              </Link>
              .
            </p>
            <p className="text-sm text-mist-400">{siteConfig.legalNotice}</p>
          </div>

          <div className="surface-card p-6">
            <h2 className="text-lg font-semibold text-white">What you should verify on-device</h2>
            <ul className="mt-4 space-y-3">
              {[
                "Destination URL matches the service you intend to use",
                "Download action comes from the operator flow, not a random mirror",
                "File behavior and requested permissions look reasonable",
                "You meet age and legal eligibility requirements before registering",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm text-mist-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <ReferralButton>Download FX99</ReferralButton>
            </div>
          </div>
        </div>
      </section>

      <InstallationGuide />

      <section className="section-pad border-t border-violet-500/10">
        <div className="container-page max-w-3xl">
          <h2 className="heading-lg">Security reminder</h2>
          <ul className="mt-6 space-y-3">
            {appInfo.securityNotes.map((note) => (
              <li key={note} className="surface-card px-5 py-4 text-sm text-mist-300">
                {note}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <h2 className="heading-lg">Download FAQ</h2>
            <div className="mt-6">
              <FAQAccordion items={faqs} />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/fx99-update/" className="btn-secondary inline-flex">
                Check update guidance
              </Link>
              <Link href="/blog/how-to-update-fx99-apk-safely/" className="btn-secondary inline-flex">
                Safe update blog post
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedArticles pagePath="/fx99-download/" />
    </>
  );
}
