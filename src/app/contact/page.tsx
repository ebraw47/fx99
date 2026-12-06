import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact FX99 Info Hub",
  description:
    "Contact the independent FX99 Info Hub about website content, corrections or disclosure questions.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact this website"
        description="Use the form below for content corrections, disclosure questions or general website enquiries."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4 body-muted">
            <p>
              This contact channel is for the independent informational website,
              not for FX99 operator customer support such as deposits,
              withdrawals or account recovery on the third-party platform.
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-violet-300 underline-offset-2 hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="text-sm text-mist-400">
              Update <code className="text-violet-300">NEXT_PUBLIC_CONTACT_EMAIL</code>{" "}
              before publishing so messages reach a real inbox.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
