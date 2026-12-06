import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read how this independent FX99 information website handles contact details, analytics configuration and external referral destinations.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How this website approaches personal information and third-party destinations."
        crumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-6 body-muted text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-semibold text-white">Who we are</h2>
            <p className="mt-3">
              {siteConfig.legalName} operates this independent informational
              website. It is not the official FX99 operator platform.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Information you provide</h2>
            <p className="mt-3">
              If you use the contact form, your name, email address and message
              are used to open a mailto draft to {siteConfig.email}. We do not
              operate a server-side contact database in this codebase.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Analytics</h2>
            <p className="mt-3">
              Google Analytics 4 can be enabled by configuring{" "}
              <code className="text-violet-300">NEXT_PUBLIC_GA_MEASUREMENT_ID</code>.
              When unset, no GA4 script is loaded. If enabled, Google may process
              usage data according to its own policies.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Referral destinations</h2>
            <p className="mt-3">
              Clicking referral buttons opens an external third-party service.
              That destination has its own privacy practices. Review them before
              creating an account or installing software.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Cookies and local storage</h2>
            <p className="mt-3">
              This site does not set marketing cookies by default. Browser
              storage used by optional analytics tools depends on whether those
              tools are configured.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Contact</h2>
            <p className="mt-3">
              Privacy questions can be sent to {siteConfig.email}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
