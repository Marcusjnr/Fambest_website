import { logo } from "@/lib/logo-paths";

export function Logo({
  variant = "horizontal",
  className,
  title = "FamBest",
}: {
  variant?: keyof typeof logo;
  className?: string;
  title?: string;
}) {
  const l = logo[variant];
  return (
    <svg
      viewBox={`0 0 ${l.w} ${l.h}`}
      fill="currentColor"
      className={className}
      role="img"
      aria-label={title}
    >
      <path d={l.d} />
    </svg>
  );
}
