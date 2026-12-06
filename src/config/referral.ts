/**
 * Central referral destination for FX99 and Win804 CTAs.
 */
export const FX99_REFERRAL_URL = "https://win804app.cool/common/store/?dl=bun09m";

/** Same live referral destination used for Win804 download CTAs. */
export const WIN804_REFERRAL_URL = FX99_REFERRAL_URL;

export const referralLinkProps = {
  href: FX99_REFERRAL_URL,
  target: "_blank" as const,
  rel: "sponsored noopener noreferrer",
};
