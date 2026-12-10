import Image from "next/image";
import Link from "next/link";
import { assets } from "@/config/assets";

type LogoProps = {
  compact?: boolean;
  className?: string;
};

/** Header logo: golden FX99.com wordmark only. */
export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center focus-ring rounded-lg ${className}`}
      aria-label="FX99 home"
    >
      <Image
        src={assets.headerLogo.src}
        alt={assets.headerLogo.alt}
        width={assets.headerLogo.width}
        height={assets.headerLogo.height}
        className={`h-auto w-auto object-contain ${compact ? "max-h-8 sm:max-h-9" : "max-h-10"}`}
        priority
        unoptimized
      />
    </Link>
  );
}
