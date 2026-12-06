import { AppMockup } from "@/components/AppMockup";
import { HeroBrand } from "@/components/HeroBrand";
import { ReferralButton } from "@/components/ReferralButton";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-violet-500/10 bg-hero-radial">
      <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div className="animate-fade-up">
          <HeroBrand />
          <p className="eyebrow">Independent · Pakistan-focused</p>
          <h1 className="heading-xl mt-4 max-w-2xl">
            FX99 APK information, Android guidance and account help
          </h1>
          <p className="body-muted mt-5 max-w-xl">
            A dedicated hub for FX99 app information: clear navigation to
            overview pages, installation considerations, login and registration
            guidance, plus transparent referral access to the external service.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ReferralButton>Download FX99</ReferralButton>
            <ReferralButton variant="secondary">Play FX99</ReferralButton>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2 text-xs text-mist-300">
            <li className="rounded-full border border-violet-400/15 bg-ink-800/60 px-3 py-1.5">
              Independent informational site
            </li>
            <li className="rounded-full border border-violet-400/15 bg-ink-800/60 px-3 py-1.5">
              Adults only (21+)
            </li>
            <li className="rounded-full border border-violet-400/15 bg-ink-800/60 px-3 py-1.5">
              JazzCash &amp; EasyPaisa
            </li>
            <li className="rounded-full border border-violet-400/15 bg-ink-800/60 px-3 py-1.5">
              Referral links disclosed
            </li>
          </ul>

          <p className="mt-6 max-w-xl text-xs leading-relaxed text-mist-400">
            {siteConfig.independenceNotice}
          </p>
        </div>

        <div className="animate-fade-up-delay">
          <AppMockup />
        </div>
      </div>
    </section>
  );
}
