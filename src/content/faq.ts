export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category: "general" | "install" | "account" | "updates" | "legal";
};

export const faqItems: FaqItem[] = [
  {
    id: "what-is-fx99-apk",
    category: "general",
    question: "What is FX99 APK?",
    answer:
      "FX99 APK refers to the Android application package associated with the FX99 mobile entertainment platform when the operator publishes one. FX99 is publicly presented as a mobile-focused lobby with slots, live casino tables and sportsbook-style options. This website explains related information for visitors in Pakistan and does not host or certify an APK file.",
  },
  {
    id: "where-find-info",
    category: "general",
    question: "Where can I find FX99 app information?",
    answer:
      "You can review structured FX99 app information on this site’s App Information, Download Guide, Login and Registration pages, plus the Blog section for deeper articles such as the Android safety checklist and JazzCash/EasyPaisa wallet guide. For live lobby details and current terms, confirm on the external FX99 destination linked from our referral buttons.",
  },
  {
    id: "how-install",
    category: "install",
    question: "How can I install the Android application?",
    answer:
      "If the operator provides an Android APK, the usual process is: open the official or referral destination on your phone, locate the authentic download action, download the package, allow installation from that source only if you trust it, then install and open the app. Exact buttons and file names can change, so follow the Download Guide and the FX99 APK Android safety checklist blog post for security checks.",
  },
  {
    id: "android-requirements",
    category: "install",
    question: "What Android requirements apply?",
    answer:
      "A specific minimum Android version, RAM requirement and package size have not been independently verified on this website. Check the operator’s download page or device prompts for current compatibility details before installing.",
  },
  {
    id: "account-access",
    category: "account",
    question: "How can I access my account?",
    answer:
      "Open the FX99 app or mobile site, choose the login option, then enter the credentials you created during registration. If login fails, verify network connectivity, password accuracy and whether the destination domain matches the service you registered with. See the Login Guide for common troubleshooting points.",
  },
  {
    id: "how-register",
    category: "account",
    question: "How can I register?",
    answer:
      "Registration is typically completed on the FX99 destination using a mobile number or email and a password, subject to the operator’s current form requirements. You must meet the service’s age and eligibility rules. Visit the Registration Guide and use the referral CTA to open the external sign-up flow.",
  },
  {
    id: "check-updates",
    category: "updates",
    question: "How can I check for updates?",
    answer:
      "Return to the operator’s official download or account area and look for an updated APK or in-app update notice. This website publishes update guidance only when version details can be verified; otherwise it explains the safe update process without inventing changelog entries.",
  },
  {
    id: "official-site",
    category: "legal",
    question: "Is this the official FX99 website?",
    answer:
      "No. This is an independent informational and referral website. It is not the official FX99 website and should not be treated as an operator-owned domain.",
  },
  {
    id: "referral-links",
    category: "legal",
    question: "Does this website use referral links?",
    answer:
      "Yes. Primary call-to-action buttons may open an external FX99 destination through a referral URL configured in one central file. Those links use rel=\"sponsored\" where appropriate, open in a new tab, and are disclosed on the Affiliate Disclosure page.",
  },
  {
    id: "pakistan-legal",
    category: "legal",
    question: "Is FX99 legal to use in Pakistan?",
    answer:
      "Online gambling and related services may be restricted or prohibited under Pakistani law depending on the activity. This website does not provide legal advice. You are responsible for checking applicable laws and the operator’s regional terms before registering, depositing or playing.",
  },
  {
    id: "payments-pakistan",
    category: "account",
    question: "Which payment methods work in Pakistan?",
    answer:
      "FX99 deposits and withdrawals for Pakistan users are available through JazzCash and EasyPaisa. Open your account cashier on the FX99 destination to complete a deposit or withdrawal with either wallet method.",
  },
  {
    id: "apk-safe",
    category: "install",
    question: "Is every FX99 APK file safe?",
    answer:
      "No. Third-party mirrors and modified packages can be unsafe. This website does not certify that any APK is verified or malware-free. Prefer the operator destination, review permissions carefully and avoid files that promise guaranteed outcomes.",
  },
];

export const faqCategories = [
  { id: "general", label: "General" },
  { id: "install", label: "Installation" },
  { id: "account", label: "Account" },
  { id: "updates", label: "Updates" },
  { id: "legal", label: "Legal & Disclosure" },
] as const;
