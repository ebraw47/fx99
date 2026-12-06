export const siteConfig = {
  name: "FX99",
  legalName: "FX99 Info Hub",
  tagline: "Independent FX99 APK information for Android users in Pakistan",
  description:
    "Explore FX99 app information, Android installation guidance, account access instructions, features and helpful updates in one place.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fx99.org.pk",
  locale: "en_PK",
  language: "en",
  country: "Pakistan",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@fx99.org.pk",
  /** Leave empty until you add a real GA4 measurement ID */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  /** Leave empty until you add a real Search Console verification token */
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  independenceNotice:
    "This website is an independent informational and referral resource. It is not the official FX99 website and is not affiliated with, endorsed by, or operated by FX99 unless separately verified and disclosed.",
  ageNotice:
    "FX99-related services are intended for adults only. Public brand materials commonly list a minimum age of 21+. Always confirm age and eligibility requirements on the destination platform before registering.",
  legalNotice:
    "Online gambling and related services may be restricted or prohibited under Pakistani law depending on activity and circumstances. Visitors are responsible for understanding and complying with applicable local laws before accessing any third-party service.",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "App Information", href: "/fx99-app/" },
  { label: "Download Guide", href: "/fx99-download/" },
  { label: "Win804", href: "/win804-download/" },
  { label: "Login Guide", href: "/fx99-login/" },
  { label: "FAQ", href: "/fx99-faq/" },
];

export const secondaryNav: NavItem[] = [
  { label: "Registration", href: "/fx99-register/" },
  { label: "Updates", href: "/fx99-update/" },
  { label: "Download Win804", href: "/win804-download/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure/" },
];

export const allIndexableRoutes = [
  "/",
  "/fx99-app/",
  "/fx99-download/",
  "/fx99-login/",
  "/fx99-register/",
  "/fx99-update/",
  "/fx99-faq/",
  "/win804-download/",
  "/about/",
  "/contact/",
  "/privacy-policy/",
  "/disclaimer/",
  "/affiliate-disclosure/",
] as const;
