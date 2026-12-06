import { appInfo } from "@/config/app-info";

export function AppInformation() {
  return (
    <section className="section-pad border-y border-violet-500/10" aria-labelledby="app-info-heading">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Details panel</p>
            <h2 id="app-info-heading" className="heading-lg mt-3">
              App information
            </h2>
            <p className="body-muted mt-4">
              Only fields we can state carefully are listed here. Technical
              package metadata such as exact version, APK size and publisher
              package ID remain unverified on this independent site.
            </p>
          </div>

          <dl className="surface-card divide-y divide-violet-500/10 overflow-hidden">
            {appInfo.verifiedFields.map((field) => (
              <div
                key={field.label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6"
              >
                <dt className="text-sm font-medium text-mist-200">{field.label}</dt>
                <dd className="text-sm leading-relaxed text-mist-300">{field.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
