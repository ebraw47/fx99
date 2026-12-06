import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description:
    "Important disclaimer covering independence, accuracy limits, adult eligibility and legal responsibility for FX99-related third-party services.",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description="Key limits on responsibility, accuracy and the independent nature of this website."
        crumbs={[{ label: "Disclaimer" }]}
      />

      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-6 body-muted text-sm sm:text-base">
          <p>{siteConfig.independenceNotice}</p>
          <p>
            Information on this website is provided for general guidance only.
            Product interfaces, download availability, payment methods and terms
            can change on the live third-party platform without notice.
          </p>
          <p>
            This website does not host APK files and does not certify that any
            Android package is safe, authentic or free from malware. Visitors
            must perform their own source checks before installing software.
          </p>
          <p>{siteConfig.ageNotice}</p>
          <p>{siteConfig.legalNotice}</p>
          <p>
            Nothing on this website constitutes legal, financial or gambling
            advice. Use of FX99 or any related service is at your own risk and
            subject to the destination platform’s terms.
          </p>
        </div>
      </section>
    </>
  );
}
