import Image from "next/image";
import { assets } from "@/config/assets";

/**
 * Illustrative phone preview — uses the real app icon when available.
 * Not a real FX99 screenshot.
 */
export function AppMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[300px]">
      <div
        aria-hidden
        className="animate-soft-pulse absolute -inset-8 rounded-full bg-violet-600/20 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-violet-400/25 bg-ink-900 p-3 shadow-card">
        <div className="overflow-hidden rounded-[1.5rem] border border-white/5 bg-gradient-to-b from-ink-700 to-ink-950">
          <div className="flex items-center justify-between px-4 pb-3 pt-4">
            <div className="flex items-center gap-2">
              {assets.appIcon.ready ? (
                <Image
                  src={assets.appIcon.src}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-lg object-cover"
                  unoptimized
                />
              ) : (
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 text-xs font-bold text-white">
                  FX
                </span>
              )}
              <div>
                <p className="text-sm font-semibold text-white">FX99</p>
                <p className="text-[10px] text-mist-400">Illustrative preview</p>
              </div>
            </div>
            <span className="rounded-full bg-violet-500/15 px-2 py-1 text-[10px] text-violet-300">
              Info
            </span>
          </div>

          <div className="space-y-3 px-4 pb-5">
            <div className="rounded-2xl bg-gradient-to-br from-violet-600/30 via-ink-800 to-ink-900 p-4">
              {assets.appIcon.ready ? (
                <Image
                  src={assets.appIcon.src}
                  alt={assets.appIcon.alt}
                  width={72}
                  height={72}
                  className="mb-3 h-16 w-16 rounded-2xl object-cover shadow-glow"
                />
              ) : null}
              <p className="text-xs text-mist-300">Independent guide</p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                FX99 APK info
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-mist-300">
                App overview, Android guidance and account help for Pakistan visitors.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {["Slots", "Live", "JazzCash", "EasyPaisa"].map((label) => (
                <div
                  key={label}
                  className="rounded-xl border border-violet-400/10 bg-ink-800/80 px-3 py-3"
                >
                  <div className="mb-2 h-1.5 w-8 rounded-full bg-violet-400/40" />
                  <p className="text-xs font-medium text-mist-100">{label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-violet-400/10 bg-ink-800/60 px-3 py-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] text-mist-300">Guides</span>
                <span className="text-[11px] text-violet-300">Open</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-mist-400/20" />
                <div className="h-2 w-4/5 rounded-full bg-mist-400/15" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-mist-400">
        Stylized preview — not an official app screenshot
      </p>
    </div>
  );
}
