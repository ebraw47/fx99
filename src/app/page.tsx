import Link from "next/link";
import { AccountLinks } from "@/components/AccountLinks";
import { AppInformation } from "@/components/AppInformation";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FeatureCards } from "@/components/FeatureCards";
import { FinalCTA } from "@/components/FinalCTA";
import { Hero } from "@/components/Hero";
import { InstallationGuide } from "@/components/InstallationGuide";
import { WhyUseUs } from "@/components/WhyUseUs";
import { faqItems } from "@/content/faq";
import { RelatedArticles } from "@/components/RelatedArticles";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const homeFaqs = faqItems.filter((item) =>
    [
      "what-is-fx99-apk",
      "where-find-info",
      "how-install",
      "android-requirements",
      "account-access",
      "how-register",
      "check-updates",
      "official-site",
      "referral-links",
      "payments-pakistan",
    ].includes(item.id),
  );

  return (
    <>
      <Hero />

      <section className="section-pad" aria-labelledby="about-fx99-heading">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">About FX99</p>
            <h2 id="about-fx99-heading" className="heading-lg mt-3">
              What this FX99 information hub covers
            </h2>
          </div>
          <div className="space-y-4 body-muted">
            <p>
              FX99 is publicly presented as a mobile-oriented entertainment
              platform with lobby areas that include slots, live casino tables
              and sportsbook-style options. For Pakistan users, deposits and
              withdrawals are available through{" "}
              <strong className="font-medium text-mist-100">JazzCash</strong> and{" "}
              <strong className="font-medium text-mist-100">EasyPaisa</strong>.
              Many visitors search for{" "}
              <strong className="font-medium text-mist-100">FX99 APK</strong>{" "}
              details when they want Android installation context, account
              access help or a clearer overview before visiting an external
              destination.
            </p>
            <p>
              This website is built as an independent guide. It organizes useful
              information, explains general Android installation considerations
              and points interested visitors to a configurable referral link. It
              does not claim to be the official FX99 operator site and does not
              invent package versions, ratings or download statistics.
            </p>
            <p className="text-sm text-mist-400">{siteConfig.legalNotice}</p>
          </div>
        </div>
      </section>

      <FeatureCards />
      <AppInformation />

      <section className="section-pad" aria-labelledby="preview-heading">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Visual preview</p>
            <h2 id="preview-heading" className="heading-lg mt-3">
              Screenshots policy
            </h2>
            <p className="body-muted mt-4">
              No verified FX99 app screenshots are bundled in this project yet.
              Rather than inventing fake application screens, this site uses a
              clearly labeled illustrative preview on the homepage and focuses
              on accurate written guidance.
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-3xl surface-card p-6 text-sm leading-relaxed text-mist-300">
            <p>
              When authentic screenshots become available inside this repository,
              they can be added under <code className="text-violet-300">public/screenshots/</code>{" "}
              with descriptive alt text and lazy loading. Until then, please
              treat any visual mockup as branding only.
            </p>
          </div>
        </div>
      </section>

      <InstallationGuide />
      <AccountLinks />
      <WhyUseUs />

      <RelatedArticles
        pagePath="/"
        title="Latest FX99 blog guides"
        description="Original articles for installation safety, wallets and login help. Related-app notes such as Win804 stay in the blog section only."
      />

      <section className="section-pad border-y border-violet-500/10" aria-labelledby="faq-heading">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="heading-lg mt-3">
              Frequently asked questions
            </h2>
            <p className="body-muted mt-4">
              Straight answers about FX99 APK information, installation,
              accounts and this website’s independent role.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <FAQAccordion items={homeFaqs} />
            <div className="mt-6 text-center">
              <Link href="/fx99-faq/" className="btn-secondary">
                View full FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
