import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { RelatedArticles } from "@/components/RelatedArticles";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "About This Independent FX99 Information Website",
  description:
    "Learn why this FX99 Info Hub exists, how it stays independent, and what kind of guidance it provides for Android users in Pakistan.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About this FX99 information hub"
        description="A concise explanation of the website’s purpose, independence and editorial approach."
        crumbs={[{ label: "About" }]}
      />

      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-5 body-muted">
          <p>
            {siteConfig.legalName} is a dedicated informational and referral
            website focused on FX99 APK and related Android guidance for visitors
            in Pakistan. The goal is to organize useful pages — app overview,
            download considerations, login, registration, updates and FAQ —
            without operating as a generic APK directory.
          </p>
          <p>{siteConfig.independenceNotice}</p>
          <p>
            Content on this site prioritizes clarity over hype. We avoid fake
            ratings, fabricated download counts, invented changelogs and
            unsupported product promises. Where technical package details are
            unavailable, pages say so directly.
          </p>
          <p>
            Primary call-to-action buttons may send visitors to an external FX99
            destination through a centralized referral URL. That relationship is
            disclosed on the{" "}
            <Link href="/affiliate-disclosure/" className="text-violet-300 underline-offset-2 hover:underline">
              Affiliate Disclosure
            </Link>{" "}
            page.
          </p>
          <p className="text-sm text-mist-400">{siteConfig.legalNotice}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact/" className="btn-secondary inline-flex">
              Contact us
            </Link>
            <Link href="/blog/" className="btn-secondary inline-flex">
              Read the blog
            </Link>
          </div>
        </div>
      </section>

      <RelatedArticles pagePath="/about/" />
    </>
  );
}
