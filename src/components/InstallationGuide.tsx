import Link from "next/link";
import { appInfo } from "@/config/app-info";
import { ReferralButton } from "@/components/ReferralButton";

const steps = [
  {
    title: "Open the trusted destination",
    body: "Use the Download FX99 referral button on this site to open the external third-party destination in a new tab. Confirm the URL before continuing.",
  },
  {
    title: "Locate the official download action",
    body: "If an Android APK is offered, use the operator’s own download control. Avoid random mirror sites and files shared in unverified chats.",
  },
  {
    title: "Review Android install permissions",
    body: "Android may ask you to allow installs from the browser or file source. Enable that permission only for the source you trust, then disable it afterward if you prefer.",
  },
  {
    title: "Install and open carefully",
    body: "Install the package, open the app, and review requested permissions. If anything looks unexpected, stop and remove the app.",
  },
];

export function InstallationGuide() {
  return (
    <section className="section-pad" aria-labelledby="install-heading">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Android guidance</p>
          <h2 id="install-heading" className="heading-lg mt-3">
            Installation guide
          </h2>
          <p className="body-muted mt-4">
            This site does not host an APK file and does not claim any package
            is verified or safe. Follow the operator destination and standard
            Android security practices.
          </p>
        </div>

        <ol className="mx-auto mt-10 max-w-3xl space-y-4">
          {steps.map((step, index) => (
            <li key={step.title} className="surface-card flex gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-violet-500/15 font-display text-sm font-semibold text-violet-300">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-8 max-w-3xl surface-card p-5">
          <h3 className="text-base font-semibold text-white">Security considerations</h3>
          <ul className="mt-3 space-y-2">
            {appInfo.securityNotes.map((note) => (
              <li key={note} className="flex gap-2 text-sm text-mist-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" aria-hidden />
                <span>{note}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ReferralButton>Download FX99</ReferralButton>
            <Link href="/fx99-download/" className="btn-secondary">
              Full download guide
            </Link>
            <Link href="/blog/fx99-apk-android-safety-checklist/" className="btn-secondary">
              Safety checklist article
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
