/**
 * Only fields that can be stated carefully without inventing product metadata.
 * Unverified technical package details are intentionally omitted.
 */
export const appInfo = {
  name: "FX99",
  displayName: "FX99 APK",
  platform: "Android (when an official APK is offered by the operator)",
  accessMethods: [
    "Mobile browser access (commonly supported)",
    "Dedicated Android application when published by the operator",
  ],
  categories: [
    {
      title: "Slots Lobby",
      description:
        "Public FX99 materials present a slots category with multiple game styles available through the mobile lobby.",
    },
    {
      title: "Live Casino Tables",
      description:
        "Live dealer tables such as blackjack and roulette-style games are listed among the brand’s mobile entertainment options.",
    },
    {
      title: "Sportsbook Access",
      description:
        "Sports betting and related bet-builder style options appear in publicly available FX99 lobby descriptions.",
    },
    {
      title: "Mobile Account Access",
      description:
        "Account registration and login are described as available from mobile browsers and, where offered, a dedicated Android app.",
    },
    {
      title: "JazzCash & EasyPaisa",
      description:
        "Deposits and withdrawals for Pakistan users are supported through JazzCash and EasyPaisa wallet methods inside the FX99 account cashier.",
    },
    {
      title: "Support Channels",
      description:
        "Brand materials describe customer support options such as live chat and email. Availability and language support should be confirmed on the live service.",
    },
  ],
  verifiedFields: [
    { label: "App name", value: "FX99" },
    { label: "Primary platform focus", value: "Mobile / Android-oriented access" },
    { label: "Content type", value: "Entertainment lobby (slots, live tables, sportsbook)" },
    { label: "Minimum age (public materials)", value: "21+" },
    {
      label: "Deposit methods (Pakistan)",
      value: "JazzCash, EasyPaisa",
    },
    {
      label: "Withdrawal methods (Pakistan)",
      value: "JazzCash, EasyPaisa",
    },
    {
      label: "Version / package size / publisher package ID",
      value: "Not independently verified on this website — confirm on the operator destination before installing.",
    },
  ],
  securityNotes: [
    "Prefer the operator’s own download destination over random third-party APK mirrors.",
    "Android will warn about installs from unknown sources — review the source carefully before enabling installation.",
    "Compare file naming and destination URL before installing. This site does not certify APK safety.",
    "Do not install modified APKs that promise guaranteed outcomes or bypassed security.",
  ],
} as const;
