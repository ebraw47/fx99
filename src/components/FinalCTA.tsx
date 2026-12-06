import { ReferralButton } from "@/components/ReferralButton";

export function FinalCTA() {
  return (
    <section className="section-pad" aria-labelledby="final-cta-heading">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-700/30 via-ink-800 to-ink-950 px-6 py-12 text-center shadow-glow sm:px-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
          />
          <p className="eyebrow">External destination</p>
          <h2 id="final-cta-heading" className="heading-lg mt-3">
            Ready to download and play FX99?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl body-muted">
            Continue to the external third-party FX99 service through our
            referral link. Review age, eligibility and local legal requirements
            before registering or installing anything.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ReferralButton>Download FX99</ReferralButton>
            <ReferralButton variant="secondary">Play FX99</ReferralButton>
          </div>
          <p className="mt-4 text-xs text-mist-400">
            Opens an external service in a new tab · rel=&quot;sponsored&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
