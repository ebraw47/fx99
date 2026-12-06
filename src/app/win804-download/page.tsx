import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { ReferralButton } from "@/components/ReferralButton";
import { JsonLd } from "@/components/JsonLd";
import { FX99_REFERRAL_URL } from "@/config/referral";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import type { FaqItem } from "@/content/faq";

export const metadata: Metadata = buildMetadata({
  title: "Download Win804 – Android Guide for Pakistan Users",
  description:
    "Independent Win804 download guidance for Android users in Pakistan, with JazzCash and EasyPaisa wallet notes, install tips and a transparent referral destination.",
  path: "/win804-download/",
});

const screenshots = [
  {
    src: "/win804/win804-game-login.webp",
    alt: "Win804 login screen on Android",
    title: "Login",
  },
  {
    src: "/win804/win804-game-register.webp",
    alt: "Win804 registration screen on Android",
    title: "Register",
  },
  {
    src: "/win804/win804-game-online-deposit.webp",
    alt: "Win804 online deposit screen showing wallet options",
    title: "Deposit",
  },
  {
    src: "/win804/win804-game-withdrawal.webp",
    alt: "Win804 withdrawal screen on Android",
    title: "Withdraw",
  },
  {
    src: "/win804/win804-game-lucky-wheel.webp",
    alt: "Win804 lucky wheel activity screen",
    title: "Lucky wheel",
  },
  {
    src: "/win804/win804-game-daily-mission.webp",
    alt: "Win804 daily mission screen",
    title: "Daily mission",
  },
] as const;

const steps = [
  "Open the Win804 referral destination from this page on your Android phone.",
  "Confirm the URL looks correct before continuing.",
  "Use the on-page download or store action offered by that destination.",
  "Allow installation from that source only if you trust it, then install the app.",
  "Open Win804, register or log in, and review permissions carefully.",
];

const win804Faqs: FaqItem[] = [
  {
    id: "what-is-win804",
    category: "general",
    question: "What is Win804?",
    answer:
      "Win804 is a mobile entertainment app destination promoted for Android users. This page provides independent download guidance and screenshots. It is not an official Win804 operator website.",
  },
  {
    id: "win804-download-how",
    category: "install",
    question: "How do I download Win804 on Android?",
    answer:
      "Use the Download Win804 button on this page to open the external referral destination, then follow the download action shown there. This website does not host the APK file itself.",
  },
  {
    id: "win804-payments",
    category: "account",
    question: "Which payment methods are used with Win804 in Pakistan?",
    answer:
      "JazzCash and EasyPaisa are the deposit and withdrawal methods referenced for Pakistan users on this information hub. Always confirm the live cashier options inside the app or destination before sending money.",
  },
  {
    id: "win804-safe",
    category: "install",
    question: "Is every Win804 APK file safe?",
    answer:
      "No. Avoid random mirrors and modified packages. Prefer the referral destination linked from this page, review Android permission prompts, and remove the app if anything looks unexpected.",
  },
  {
    id: "win804-vs-fx99",
    category: "general",
    question: "Why is Win804 on an FX99 information website?",
    answer:
      "This independent hub focuses on FX99 information and also publishes a separate Win804 download guide for visitors who search that related destination. Both CTAs can use the same configured referral URL.",
  },
];

export default function Win804DownloadPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Download Win804",
        item: `${siteConfig.url.replace(/\/$/, "")}/win804-download/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageHero
        eyebrow="Win804 Download"
        title="Download Win804 for Android in Pakistan"
        description="A dedicated Win804 download guide with real app screenshots, JazzCash and EasyPaisa notes, and a transparent referral link to the external destination."
        crumbs={[{ label: "Download Win804" }]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-5">
            <Image
              src="/win804/win804-game-header-logo.webp"
              alt="Win804 game logo"
              width={330}
              height={100}
              className="h-auto w-full max-w-[240px] object-contain"
              priority
            />
            <h2 className="heading-lg text-white">Win804 Android download overview</h2>
            <p className="body-muted">
              This page helps Pakistan-based visitors understand how to reach the
              Win804 download destination, what the app interface looks like, and
              which wallet methods are referenced for deposits and withdrawals.
            </p>
            <p className="body-muted">
              The Download Win804 button opens an external third-party service
              through the referral URL configured for this website. This site does
              not host APK binaries and does not certify package safety.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ReferralButton>Download Win804</ReferralButton>
              <Link href="/fx99-download/" className="btn-secondary">
                FX99 download guide
              </Link>
            </div>
            <p className="text-xs text-mist-400">
              Referral destination: {FX99_REFERRAL_URL}
            </p>
            <p className="text-sm text-mist-400">{siteConfig.legalNotice}</p>
          </div>

          <div className="relative mx-auto w-full max-w-[280px]">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full bg-violet-600/15 blur-3xl"
            />
            <Image
              src="/win804/win804-game.webp"
              alt="Win804 app icon"
              width={512}
              height={512}
              className="relative rounded-[2rem] border border-violet-400/20 shadow-card"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-violet-500/10">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Screenshots</p>
            <h2 className="heading-lg mt-3">Win804 app screens</h2>
            <p className="body-muted mt-4">
              Real Win804 interface screens used for orientation only. Layouts
              and labels can change on the live app.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {screenshots.map((shot) => (
              <figure key={shot.src} className="surface-card overflow-hidden p-3">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={964}
                  height={1518}
                  className="h-auto w-full rounded-xl object-cover"
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <figcaption className="px-1 pb-1 pt-3 text-sm font-medium text-mist-200">
                  {shot.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg">Installation steps</h2>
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

          <div className="space-y-4">
            <div className="surface-card p-6">
              <h2 className="text-lg font-semibold text-white">Pakistan wallet notes</h2>
              <p className="mt-3 text-sm leading-relaxed text-mist-300">
                Deposits and withdrawals referenced for Pakistan users on this
                hub are JazzCash and EasyPaisa. Confirm the cashier list inside
                Win804 before transferring funds.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-mist-300">
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  JazzCash deposit and withdrawal support
                </li>
                <li className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  EasyPaisa deposit and withdrawal support
                </li>
              </ul>
              <div className="mt-6">
                <ReferralButton>Download Win804</ReferralButton>
              </div>
            </div>

            <div className="surface-card p-6">
              <h2 className="text-lg font-semibold text-white">Security reminder</h2>
              <ul className="mt-3 space-y-2 text-sm text-mist-300">
                <li>Prefer the linked referral destination over unknown mirrors.</li>
                <li>Review Android install permissions before allowing unknown sources.</li>
                <li>Adults only — confirm age and local legal eligibility first.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-violet-500/10">
        <div className="container-page max-w-3xl">
          <h2 className="heading-lg">Win804 download FAQ</h2>
          <div className="mt-6">
            <FAQAccordion items={win804Faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
