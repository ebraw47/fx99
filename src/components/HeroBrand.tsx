import Image from "next/image";
import { assets } from "@/config/assets";

/** Hero brand — logo/icon only, no domain text. */
export function HeroBrand() {
  if (assets.heroLogo.ready) {
    return (
      <div className="mb-6">
        <Image
          src={assets.heroLogo.src}
          alt={assets.heroLogo.alt}
          width={assets.heroLogo.width}
          height={assets.heroLogo.height}
          className="h-auto w-full max-w-[260px] object-contain sm:max-w-[320px]"
          priority
          unoptimized
        />
      </div>
    );
  }

  return (
    <div className="mb-6 flex items-center gap-4">
      <Image
        src={assets.appIcon.src}
        alt={assets.appIcon.alt}
        width={80}
        height={80}
        className="h-16 w-16 rounded-2xl object-cover shadow-glow sm:h-20 sm:w-20"
        priority
        unoptimized
      />
      <p className="font-display text-3xl font-semibold text-white sm:text-4xl">FX99</p>
    </div>
  );
}
