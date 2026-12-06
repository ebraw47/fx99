import Link from "next/link";
import { ReferralButton } from "@/components/ReferralButton";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="heading-xl mt-3">Page not found</h1>
        <p className="body-muted mt-4">
          The page you requested does not exist or may have moved. Use the links
          below to continue exploring FX99 information.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/fx99-faq/" className="btn-secondary">
            Browse FAQ
          </Link>
          <ReferralButton variant="secondary">Download FX99</ReferralButton>
        </div>
      </div>
    </section>
  );
}
