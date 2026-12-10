import Link from "next/link";

const cards = [
  {
    href: "/fx99-login/",
    title: "FX99 Login",
    description:
      "Step-by-step account access guidance, common login problems and safety checks before entering credentials.",
    blogHref: "/blog/fx99-login-problems-pakistan/",
    blogLabel: "Login problems article",
  },
  {
    href: "/fx99-register/",
    title: "FX99 Registration",
    description:
      "How registration typically works, eligibility reminders and what to confirm before creating an account.",
    blogHref: "/blog/fx99-jazzcash-easypaisa-wallet-guide/",
    blogLabel: "Wallet guide after signup",
  },
];

export function AccountLinks() {
  return (
    <section className="section-pad border-y border-violet-500/10" aria-labelledby="account-heading">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Account access</p>
          <h2 id="account-heading" className="heading-lg mt-3">
            Login and registration information
          </h2>
          <p className="body-muted mt-4">
            Separate guides keep login and registration intents clear for
            Pakistan-based search visitors.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="surface-card group p-6 transition hover:border-violet-400/35 focus-ring"
            >
              <h3 className="text-xl font-semibold text-white group-hover:text-violet-200">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-300">
                {card.description}
              </p>
              <span className="mt-5 inline-flex text-sm font-semibold text-violet-300">
                Open guide →
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 text-center sm:flex-row sm:justify-center">
          {cards.map((card) => (
            <Link
              key={card.blogHref}
              href={card.blogHref}
              className="text-sm font-semibold text-violet-300 hover:text-violet-200 focus-ring rounded"
            >
              {card.blogLabel} →
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
