export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "cta"; label: string }
  | { type: "links"; title: string; items: Array<{ label: string; href: string }> };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  readingMinutes: number;
  coverImage?: { src: string; alt: string; width?: number; height?: number };
  /** Optional secondary mark shown beside the cover (e.g. app icon + wordmark). */
  coverIcon?: { src: string; alt: string; width?: number; height?: number };
  /** Hero referral CTA label (first viewport). */
  ctaLabel?: string;
  relatedHrefs?: string[];
  relatedPostSlugs?: string[];
  blocks: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "fx99-apk-android-safety-checklist",
    title: "FX99 APK Android Safety Checklist for Pakistan Users",
    description:
      "A practical checklist for installing FX99-related Android packages safely, including source checks, permissions and adult eligibility reminders.",
    date: "2026-03-10",
    category: "Installation",
    readingMinutes: 6,
    relatedHrefs: ["/fx99-download/", "/fx99-update/"],
    relatedPostSlugs: [
      "fx99-apk-or-mobile-browser",
      "how-to-update-fx99-apk-safely",
      "fx99-jazzcash-easypaisa-wallet-guide",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Many people in Pakistan search for FX99 APK when they want Android installation guidance. Before you install anything, slow down and verify the destination. This checklist focuses on process — not fake safety seals or invented package scores.",
      },
      {
        type: "heading",
        text: "1. Confirm you are on a destination you trust",
      },
      {
        type: "paragraph",
        text: "Open FX99 only through a link you intentionally chose, such as the referral CTA on this independent site. Compare the URL carefully. Lookalike domains are a common way credentials and payments get stolen.",
      },
      {
        type: "heading",
        text: "2. Prefer the operator flow over random mirrors",
      },
      {
        type: "list",
        items: [
          "Avoid APK files shared in unverified chat groups",
          "Skip packages that promise guaranteed outcomes or “modded” balances",
          "If a download page looks rushed, cloned or full of aggressive pop-ups, leave",
        ],
      },
      {
        type: "heading",
        text: "3. Review Android install permissions",
      },
      {
        type: "paragraph",
        text: "Android will warn you when installing from outside the Play Store. That warning is normal for sideloaded apps, but it is not a green light. Allow the permission only for the source you trust, install the package, then turn unknown-source install access off again if you prefer.",
      },
      {
        type: "heading",
        text: "4. Check what the app asks for after opening",
      },
      {
        type: "paragraph",
        text: "After install, open FX99 and read every permission prompt. If the app asks for unrelated access that does not match an entertainment lobby, stop and uninstall. This website does not host APK files and does not certify that any package is malware-free.",
      },
      {
        type: "heading",
        text: "5. Confirm age and local rules first",
      },
      {
        type: "paragraph",
        text: "FX99-related services are intended for adults. Public materials commonly list 21+. Online gambling-style activity may be restricted under Pakistani law depending on the circumstances. You are responsible for checking eligibility before registering or depositing.",
      },
      {
        type: "cta",
        label: "Download FX99",
      },
      {
        type: "links",
        title: "Continue with these guides",
        items: [
          { label: "Full FX99 download page", href: "/fx99-download/" },
          { label: "APK vs mobile browser comparison", href: "/blog/fx99-apk-or-mobile-browser/" },
          { label: "Safe FX99 update process", href: "/blog/how-to-update-fx99-apk-safely/" },
        ],
      },
    ],
  },
  {
    slug: "fx99-jazzcash-easypaisa-wallet-guide",
    title: "FX99 JazzCash and EasyPaisa Wallet Guide for Pakistan",
    description:
      "How JazzCash and EasyPaisa fit into FX99 deposits and withdrawals for Pakistan users, plus practical checks before you send money.",
    date: "2026-03-12",
    category: "Payments",
    readingMinutes: 5,
    relatedHrefs: ["/fx99-register/", "/fx99-app/"],
    relatedPostSlugs: [
      "fx99-login-problems-pakistan",
      "fx99-apk-android-safety-checklist",
      "download-win804-android",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "For Pakistan users on this information hub, FX99 deposits and withdrawals are referenced through JazzCash and EasyPaisa. Wallet options can still vary inside the live cashier, so treat the in-app list as the final source of truth.",
      },
      {
        type: "heading",
        text: "Before you deposit",
      },
      {
        type: "list",
        items: [
          "Finish registration and any account verification prompts first",
          "Open the cashier and confirm JazzCash or EasyPaisa is actually listed",
          "Use only wallet accounts you control",
          "Save the transaction reference from your wallet app",
        ],
      },
      {
        type: "heading",
        text: "Deposit flow in plain terms",
      },
      {
        type: "paragraph",
        text: "Typical wallet deposits follow a short path: open FX99, enter the cashier, choose JazzCash or EasyPaisa, enter the amount, then complete confirmation in your wallet app. Timing depends on the destination platform and network conditions.",
      },
      {
        type: "heading",
        text: "Withdrawal checks",
      },
      {
        type: "paragraph",
        text: "Withdrawals often require completed profile checks. Confirm the payout method matches the wallet details on your account, then submit only once. If a request is delayed, use the destination’s own support channels rather than third-party “agents.”",
      },
      {
        type: "heading",
        text: "What this site does not claim",
      },
      {
        type: "paragraph",
        text: "This page does not invent processing times, bonus amounts or guaranteed payouts. Payment availability and rules belong to the live FX99 destination.",
      },
      {
        type: "cta",
        label: "Open FX99 destination",
      },
      {
        type: "links",
        title: "Related pages and articles",
        items: [
          { label: "FX99 registration guide", href: "/fx99-register/" },
          { label: "FX99 app overview", href: "/fx99-app/" },
          { label: "Login problems troubleshooting", href: "/blog/fx99-login-problems-pakistan/" },
        ],
      },
    ],
  },
  {
    slug: "fx99-login-problems-pakistan",
    title: "FX99 Login Problems in Pakistan: Common Fixes",
    description:
      "Troubleshoot FX99 login issues on Android and mobile browsers, from wrong destinations to password resets and network failures.",
    date: "2026-03-14",
    category: "Account",
    readingMinutes: 5,
    relatedHrefs: ["/fx99-login/", "/fx99-register/"],
    relatedPostSlugs: [
      "fx99-jazzcash-easypaisa-wallet-guide",
      "fx99-apk-or-mobile-browser",
      "fx99-apk-android-safety-checklist",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "FX99 Login searches usually mean someone already has an account and cannot get back in. Most failures come from the wrong website, mixed credentials or unstable mobile data — not from a mysterious account wipe.",
      },
      {
        type: "heading",
        text: "Check the destination first",
      },
      {
        type: "paragraph",
        text: "Make sure you are signing into the same service where you registered. Fake login pages collect passwords. Use a known referral or operator destination and look at the URL before typing anything.",
      },
      {
        type: "heading",
        text: "Credential mismatches",
      },
      {
        type: "list",
        items: [
          "Try the same identifier type you used at signup: email or mobile number",
          "Watch for country-code formatting on phone logins",
          "Reset the password only through the official on-platform recovery option",
        ],
      },
      {
        type: "heading",
        text: "Network and app cache issues",
      },
      {
        type: "paragraph",
        text: "Switch between Wi-Fi and mobile data if the login spinner never finishes. If you use an installed Android package, updating from a trusted source or clearing the app cache can help after destination and password checks fail.",
      },
      {
        type: "heading",
        text: "Still blocked?",
      },
      {
        type: "paragraph",
        text: "Contact support on the live FX99 destination. This independent website cannot reset third-party accounts or reverse deposits.",
      },
      {
        type: "cta",
        label: "Play FX99",
      },
      {
        type: "links",
        title: "Helpful next steps",
        items: [
          { label: "Main FX99 login guide", href: "/fx99-login/" },
          { label: "Registration guide", href: "/fx99-register/" },
          { label: "JazzCash and EasyPaisa wallet guide", href: "/blog/fx99-jazzcash-easypaisa-wallet-guide/" },
        ],
      },
    ],
  },
  {
    slug: "fx99-apk-or-mobile-browser",
    title: "FX99 APK or Mobile Browser: Which Should You Use?",
    description:
      "Compare FX99 Android package access with mobile browser access so Pakistan users can choose the path that fits their device and risk comfort.",
    date: "2026-03-16",
    category: "Guides",
    readingMinutes: 5,
    relatedHrefs: ["/fx99-app/", "/fx99-download/"],
    relatedPostSlugs: [
      "fx99-apk-android-safety-checklist",
      "how-to-update-fx99-apk-safely",
      "fx99-login-problems-pakistan",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "FX99 is commonly presented as mobile-first. Some visitors prefer a dedicated Android package. Others stay in the mobile browser. Neither path is automatically “safer” — the quality of the destination and your own checks matter more than the icon on your home screen.",
      },
      {
        type: "heading",
        text: "When the APK path makes sense",
      },
      {
        type: "list",
        items: [
          "You want a home-screen shortcut and app-style navigation",
          "The operator publishes an Android package from a destination you trust",
          "You are comfortable reviewing sideload permissions",
        ],
      },
      {
        type: "heading",
        text: "When the browser path makes sense",
      },
      {
        type: "list",
        items: [
          "You do not want to enable unknown-source installs",
          "You are testing the lobby before committing to an install",
          "Your device policy blocks sideloaded packages",
        ],
      },
      {
        type: "heading",
        text: "Shared rules for both paths",
      },
      {
        type: "paragraph",
        text: "Use a trusted destination, protect your login details, confirm JazzCash or EasyPaisa inside the cashier before paying, and stay within adult eligibility rules. This site remains an independent information and referral hub for FX99.",
      },
      {
        type: "cta",
        label: "Download FX99",
      },
      {
        type: "links",
        title: "Keep exploring",
        items: [
          { label: "FX99 app information page", href: "/fx99-app/" },
          { label: "Android safety checklist", href: "/blog/fx99-apk-android-safety-checklist/" },
          { label: "Download guide", href: "/fx99-download/" },
        ],
      },
    ],
  },
  {
    slug: "how-to-update-fx99-apk-safely",
    title: "How to Update FX99 APK Safely Without Fake Changelogs",
    description:
      "A careful FX99 update process for Android users when version history is not independently verified on this website.",
    date: "2026-03-18",
    category: "Updates",
    readingMinutes: 4,
    relatedHrefs: ["/fx99-update/", "/fx99-download/"],
    relatedPostSlugs: [
      "fx99-apk-android-safety-checklist",
      "fx99-apk-or-mobile-browser",
      "fx99-login-problems-pakistan",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "Search results for FX99 Update often invent version numbers. This independent site does not publish a fake changelog. Instead, use a repeatable update process that keeps you on a trusted destination.",
      },
      {
        type: "heading",
        text: "Safe update steps",
      },
      {
        type: "list",
        items: [
          "Return to the same trusted FX99 destination you used before",
          "Look for an official download or update action",
          "Compare the destination URL before installing",
          "Install the update and re-check permissions",
          "Remove unexpected packages that request unrelated access",
        ],
      },
      {
        type: "heading",
        text: "Why we omit invented version tables",
      },
      {
        type: "paragraph",
        text: "Exact package IDs, file sizes and release notes change. Publishing made-up version history helps rankings for a week and damages trust afterward. When verified release notes are available, they can be added to the Updates page.",
      },
      {
        type: "cta",
        label: "Download FX99",
      },
      {
        type: "links",
        title: "Related update resources",
        items: [
          { label: "FX99 updates page", href: "/fx99-update/" },
          { label: "Download and install guide", href: "/fx99-download/" },
          { label: "Android safety checklist", href: "/blog/fx99-apk-android-safety-checklist/" },
        ],
      },
    ],
  },
  {
    slug: "download-win804-android",
    title: "Download Win804 on Android: Independent Guide for Pakistan",
    description:
      "A separate blog guide to downloading Win804 on Android, with screenshots, JazzCash and EasyPaisa notes, and a transparent referral link.",
    date: "2026-03-20",
    category: "Related apps",
    readingMinutes: 7,
    coverImage: {
      src: "/win804/win804-game-header-logo.png",
      alt: "Win804 game logo",
      width: 330,
      height: 100,
    },
    coverIcon: {
      src: "/win804/win804-game.png",
      alt: "Win804 app icon",
      width: 120,
      height: 120,
    },
    ctaLabel: "Download Win804",
    relatedHrefs: ["/fx99-download/", "/blog/"],
    relatedPostSlugs: [
      "fx99-apk-android-safety-checklist",
      "fx99-jazzcash-easypaisa-wallet-guide",
      "fx99-apk-or-mobile-browser",
    ],
    blocks: [
      {
        type: "paragraph",
        text: "This article is a standalone blog post about Win804 — not a primary FX99 website section. It exists for readers who specifically want Win804 download guidance while browsing this independent information hub.",
      },
      {
        type: "heading",
        text: "What Win804 is, in brief",
      },
      {
        type: "paragraph",
        text: "Win804 is promoted as a mobile entertainment destination for Android users. This post explains how to reach a download destination carefully, shows real interface screenshots, and notes JazzCash and EasyPaisa as the Pakistan wallet methods referenced on this hub.",
      },
      {
        type: "heading",
        text: "Download steps",
      },
      {
        type: "list",
        items: [
          "Open the referral destination from the Download Win804 button below",
          "Confirm the URL before continuing",
          "Use the download or store action shown on that destination",
          "Allow installation from that source only if you trust it",
          "Install, open the app, then review permissions",
        ],
      },
      {
        type: "cta",
        label: "Download Win804",
      },
      {
        type: "heading",
        text: "App screenshots",
      },
      {
        type: "image",
        src: "/win804/win804-game-login.webp",
        alt: "Win804 login screen on Android",
        caption: "Login screen",
      },
      {
        type: "image",
        src: "/win804/win804-game-register.webp",
        alt: "Win804 registration screen on Android",
        caption: "Registration screen",
      },
      {
        type: "image",
        src: "/win804/win804-game-online-deposit.webp",
        alt: "Win804 online deposit screen",
        caption: "Deposit screen",
      },
      {
        type: "image",
        src: "/win804/win804-game-withdrawal.webp",
        alt: "Win804 withdrawal screen",
        caption: "Withdrawal screen",
      },
      {
        type: "image",
        src: "/win804/win804-game-lucky-wheel.webp",
        alt: "Win804 lucky wheel screen",
        caption: "Lucky wheel activity",
      },
      {
        type: "image",
        src: "/win804/win804-game-daily-mission.webp",
        alt: "Win804 daily mission screen",
        caption: "Daily mission screen",
      },
      {
        type: "heading",
        text: "Pakistan wallet notes",
      },
      {
        type: "paragraph",
        text: "JazzCash and EasyPaisa are the deposit and withdrawal methods referenced for Pakistan users here. Always confirm the live cashier list before sending money.",
      },
      {
        type: "heading",
        text: "Important limits",
      },
      {
        type: "paragraph",
        text: "This is not an official Win804 website. The article does not host an APK file and does not certify safety. Adults only. Check local legal rules before registering or playing.",
      },
      {
        type: "cta",
        label: "Download Win804",
      },
      {
        type: "links",
        title: "Back to FX99 resources",
        items: [
          { label: "FX99 download guide", href: "/fx99-download/" },
          { label: "FX99 safety checklist", href: "/blog/fx99-apk-android-safety-checklist/" },
          { label: "All blog posts", href: "/blog/" },
        ],
      },
    ],
  },
];

export function getAllBlogPosts() {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogSlugs() {
  return blogPosts.map((post) => post.slug);
}
