/**
 * Maps core FX99 pages to related blog posts for internal linking.
 */
export const pageRelatedBlogs: Record<string, string[]> = {
  "/": [
    "fx99-apk-android-safety-checklist",
    "fx99-jazzcash-easypaisa-wallet-guide",
    "fx99-login-problems-pakistan",
  ],
  "/fx99-app/": [
    "fx99-apk-or-mobile-browser",
    "fx99-jazzcash-easypaisa-wallet-guide",
    "fx99-apk-android-safety-checklist",
  ],
  "/fx99-download/": [
    "fx99-apk-android-safety-checklist",
    "fx99-apk-or-mobile-browser",
    "how-to-update-fx99-apk-safely",
  ],
  "/fx99-login/": [
    "fx99-login-problems-pakistan",
    "fx99-apk-or-mobile-browser",
    "fx99-jazzcash-easypaisa-wallet-guide",
  ],
  "/fx99-register/": [
    "fx99-jazzcash-easypaisa-wallet-guide",
    "fx99-login-problems-pakistan",
    "fx99-apk-android-safety-checklist",
  ],
  "/fx99-update/": [
    "how-to-update-fx99-apk-safely",
    "fx99-apk-android-safety-checklist",
    "fx99-apk-or-mobile-browser",
  ],
  "/fx99-faq/": [
    "fx99-apk-android-safety-checklist",
    "fx99-login-problems-pakistan",
    "fx99-jazzcash-easypaisa-wallet-guide",
  ],
  "/about/": [
    "fx99-apk-android-safety-checklist",
    "download-win804-android",
  ],
};

export const footerBlogLinks = [
  {
    label: "APK safety checklist",
    href: "/blog/fx99-apk-android-safety-checklist/",
  },
  {
    label: "JazzCash & EasyPaisa guide",
    href: "/blog/fx99-jazzcash-easypaisa-wallet-guide/",
  },
  {
    label: "Login problems guide",
    href: "/blog/fx99-login-problems-pakistan/",
  },
  {
    label: "APK vs browser",
    href: "/blog/fx99-apk-or-mobile-browser/",
  },
  {
    label: "Safe update guide",
    href: "/blog/how-to-update-fx99-apk-safely/",
  },
  {
    label: "Download Win804 (blog)",
    href: "/blog/download-win804-android/",
  },
] as const;
