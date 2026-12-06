const points = [
  {
    title: "Organized app information",
    body: "FX99 topics are split into focused pages so visitors can find overview, download, login and update guidance without duplicate filler content.",
  },
  {
    title: "Easy navigation",
    body: "A clean header, breadcrumbs and internal links help Android users move quickly between related guides.",
  },
  {
    title: "Installation considerations",
    body: "Android permission and source-checking guidance is explained without false safety certifications.",
  },
  {
    title: "Transparent referral disclosure",
    body: "External CTAs use a centralized referral URL, open safely in a new tab and are labeled as third-party destinations.",
  },
];

export function WhyUseUs() {
  return (
    <section className="section-pad" aria-labelledby="why-heading">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why this site</p>
          <h2 id="why-heading" className="heading-lg mt-3">
            Why use this website?
          </h2>
          <p className="body-muted mt-4">
            Practical structure and clear disclosures — not fabricated trust
            badges, fake ratings or invented download counters.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {points.map((point) => (
            <article key={point.title} className="surface-card p-5">
              <h3 className="text-lg font-semibold text-white">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{point.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
