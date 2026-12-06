import { appInfo } from "@/config/app-info";

const icons = [
  // Simple inline icons keep the page free of external image assets
  <path key="1" d="M4 7h16v10H4zM8 17v2m8-2v2M9 10h.01M15 10h.01M9 13h6" />,
  <path key="2" d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />,
  <path key="3" d="M4 19V5m0 14h16M8 15l3-4 3 2 4-6" />,
  <path key="4" d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 8a7 7 0 0114 0" />,
  <path key="5" d="M3 10h18M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />,
  <path key="6" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.4-4 8-9 8a9.7 9.7 0 01-4-.8L3 21l1.9-4.2A7.8 7.8 0 013 12c0-4.4 4-8 9-8s9 3.6 9 8z" />,
];

export function FeatureCards() {
  return (
    <section className="section-pad" aria-labelledby="features-heading">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Verified theme areas</p>
          <h2 id="features-heading" className="heading-lg mt-3">
            Key FX99 experience areas
          </h2>
          <p className="body-muted mt-4">
            These themes are drawn from publicly available FX99 materials.
            Exact lobby contents and game lists can change on the live platform.
            Pakistan deposit and withdrawal methods covered here are JazzCash and
            EasyPaisa.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {appInfo.categories.map((feature, index) => (
            <article
              key={feature.title}
              className="surface-card p-5 transition duration-200 hover:border-violet-400/30 hover:bg-ink-700/60"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {icons[index]}
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
