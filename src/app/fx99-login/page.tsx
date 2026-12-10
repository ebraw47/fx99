import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { RelatedArticles } from "@/components/RelatedArticles";
import { faqItems } from "@/content/faq";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FX99 Login Guide – Account Access Help",
  description:
    "Follow independent FX99 login guidance covering typical account access steps, common problems and safety checks before entering credentials.",
  path: "/fx99-login/",
});

const steps = [
  "Open the FX99 app or the external mobile destination from a trusted referral or operator link.",
  "Choose the login option on the account screen.",
  "Enter the mobile number or email and password associated with your account.",
  "Complete any additional verification prompts shown by the live platform.",
  "If access fails, reset credentials only through official on-platform recovery options.",
];

const problems = [
  {
    title: "Wrong destination",
    body: "Lookalike domains can harvest credentials. Confirm the URL before signing in.",
  },
  {
    title: "Network interruptions",
    body: "Unstable mobile data can interrupt login sessions. Retry on a stable connection.",
  },
  {
    title: "Credential mismatches",
    body: "Ensure you are using the same identifier type you registered with (email or phone).",
  },
  {
    title: "App or cache issues",
    body: "If using an installed APK, updating or reinstalling from a trusted source may help after other checks fail.",
  },
];

export default function Fx99LoginPage() {
  const faqs = faqItems.filter((item) =>
    ["account-access", "how-register", "referral-links"].includes(item.id),
  );

  return (
    <>
      <PageHero
        eyebrow="FX99 Login"
        title="FX99 login and account access information"
        description="Clear guidance for visitors searching FX99 Login in Pakistan, with emphasis on safe credential handling."
        crumbs={[{ label: "Login Guide" }]}
        ctaLabel="Download FX99"
      />

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="heading-lg">Login instructions</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="surface-card flex gap-4 p-5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-500/15 text-sm font-semibold text-violet-300">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-mist-300">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="surface-card h-fit p-6">
            <h2 className="text-lg font-semibold text-white">Before you sign in</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist-300">
              This page explains typical account access patterns. Exact login
              fields and verification steps are controlled by the live FX99
              destination and can change.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <ReferralButton>Play FX99</ReferralButton>
              <Link href="/fx99-register/" className="btn-secondary">
                Need to register?
              </Link>
              <Link
                href="/blog/fx99-login-problems-pakistan/"
                className="text-sm font-semibold text-violet-300 hover:text-violet-200 focus-ring rounded"
              >
                Read login problems blog →
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad border-t border-violet-500/10">
        <div className="container-page">
          <h2 className="heading-lg">Common access problems</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {problems.map((item) => (
              <article key={item.title} className="surface-card p-5">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-mist-300">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="heading-lg">Login FAQ</h2>
            <div className="mt-6">
              <FAQAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <RelatedArticles pagePath="/fx99-login/" />
    </>
  );
}
