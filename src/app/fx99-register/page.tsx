import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import { faqItems } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "FX99 Registration Guide – Create an Account Safely",
  description:
    "Learn how FX99 registration typically works, what to confirm before signing up, and how this independent site handles referral access.",
  path: "/fx99-register/",
});

const steps = [
  "Open the external FX99 destination using the referral CTA on this site.",
  "Choose the registration or sign-up option.",
  "Provide the requested contact details, such as a mobile number or email, and create a strong password.",
  "Accept only terms you have read and understood on the destination platform.",
  "Complete any verification steps shown before using account features.",
];

export default function Fx99RegisterPage() {
  const faqs = faqItems.filter((item) =>
    ["how-register", "pakistan-legal", "payments-pakistan", "official-site"].includes(item.id),
  );

  return (
    <>
      <PageHero
        eyebrow="FX99 Registration"
        title="FX99 registration information and account setup guidance"
        description="A distinct registration-intent page for visitors who need signup orientation rather than login troubleshooting."
        crumbs={[{ label: "Registration" }]}
        ctaLabel="Download FX99"
      />

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 body-muted">
            <h2 className="heading-lg text-white">Account requirements</h2>
            <p>
              Public FX99 materials commonly indicate adult-only access with a
              minimum age of 21+. Exact identity checks, document requests and
              regional restrictions are defined by the operator and may vary.
            </p>
            <p>
              After registration, deposits and withdrawals can be completed with
              JazzCash and EasyPaisa through the FX99 account cashier. See the{" "}
              <Link href="/blog/fx99-jazzcash-easypaisa-wallet-guide/" className="text-violet-300 underline-offset-2 hover:underline">
                JazzCash and EasyPaisa wallet guide
              </Link>{" "}
              for practical checks before you send money.
            </p>
            <p className="text-sm text-mist-400">{siteConfig.ageNotice}</p>
            <p className="text-sm text-mist-400">{siteConfig.legalNotice}</p>
          </div>

          <div className="surface-card p-6">
            <h2 className="text-lg font-semibold text-white">Registration instructions</h2>
            <ol className="mt-4 space-y-3">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-mist-300">
                  <span className="font-semibold text-violet-300">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ReferralButton>Play FX99</ReferralButton>
              <Link href="/fx99-login/" className="btn-secondary">
                Already registered?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-violet-500/10">
        <div className="container-page max-w-3xl">
          <h2 className="heading-lg">Registration FAQ</h2>
          <div className="mt-6">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <RelatedArticles pagePath="/fx99-register/" />
    </>
  );
}
