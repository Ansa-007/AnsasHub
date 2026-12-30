import { cn } from "../utils/cn";
import { socialLinks } from "../data/portfolio";

type SocialLinksProps = {
  /** "light" = for cream/white surfaces · "dark" = for pine surfaces */
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
};

/**
 * Accessible icon links for GitHub, LinkedIn and Email.
 * External profiles open in a new tab with safe rel attributes.
 */
export function SocialLinks({ tone = "light", size = "lg", className }: SocialLinksProps) {
  const dimension = size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const iconSize = size === "lg" ? 19 : 16;

  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)} aria-label="Social media and email links">
      {socialLinks.map((social) => {
        const Icon = social.icon;
        const isExternal = social.external;
        return (
          <li key={social.id}>
            <a
              href={social.href}
              aria-label={social.label}
              title={social.label}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer me" }
                : {})}
              className={cn(
                "flex items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-500 focus-visible:ring-offset-2",
                dimension,
                tone === "light"
                  ? "border-pine-900/15 bg-white/70 text-pine-800 shadow-soft hover:border-pine-800 hover:bg-pine-800 hover:text-cream-50 hover:shadow-card focus-visible:ring-offset-cream-100"
                  : "border-cream-100/20 bg-white/[0.05] text-cream-100 hover:border-cream-100/70 hover:bg-cream-100 hover:text-pine-900 focus-visible:ring-offset-pine-900",
              )}
            >
              <Icon size={iconSize} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
