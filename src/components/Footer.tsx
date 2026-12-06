import Link from "next/link";
import { legalNav, primaryNav, secondaryNav, siteConfig } from "@/config/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-violet-500/10 bg-ink-950/90">
      <div className="container-page section-pad !pb-10 !pt-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-md body-muted text-sm">
              Independent FX99 information hub for Android users in Pakistan.
              Clear guides for app overview, installation considerations, login
              and registration — with transparent referral links.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-mist-400">
              {siteConfig.independenceNotice}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-mist-200">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {[...primaryNav, ...secondaryNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-mist-300 transition hover:text-white focus-ring rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-mist-200">
              Legal
            </h2>
            <ul className="mt-4 space-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-mist-300 transition hover:text-white focus-ring rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact/"
                  className="text-sm text-mist-300 transition hover:text-white focus-ring rounded"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-3 border-t border-violet-500/10 pt-6 text-xs leading-relaxed text-mist-400">
          <p>{siteConfig.ageNotice}</p>
          <p>{siteConfig.legalNotice}</p>
          <p>
            © {year} {siteConfig.legalName}. All rights reserved. Referral
            destinations are external third-party services.
          </p>
        </div>
      </div>
    </footer>
  );
}
