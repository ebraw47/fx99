/**
 * Brand assets under public/icons.
 * Header uses the golden FX99.com wordmark only.
 */
export const assets = {
  headerLogo: {
    src: "/icons/logo-header.webp",
    alt: "FX99.com",
    width: 445,
    height: 118,
    ready: true,
  },
  heroLogo: {
    src: "/icons/logo-hero.webp",
    alt: "FX99",
    width: 500,
    height: 185,
    ready: false,
  },
  appIcon: {
    src: "/icons/app-icon.webp",
    alt: "FX99 app icon",
    width: 150,
    height: 150,
    ready: true,
  },
  favicon: {
    src: "/favicon.ico",
    ready: true,
  },
  domainLabel: "fx99.org.pk",
  imagesDir: "/images",
  screenshotsDir: "/screenshots",
} as const;
