import { referralLinkProps } from "@/config/referral";

type ReferralButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
};

export function ReferralButton({
  children,
  className = "",
  variant = "primary",
}: ReferralButtonProps) {
  const base = variant === "primary" ? "btn-primary" : "btn-secondary";

  return (
    <a {...referralLinkProps} className={`${base} ${className}`}>
      {children}
      <span className="sr-only"> (opens external third-party service)</span>
    </a>
  );
}
