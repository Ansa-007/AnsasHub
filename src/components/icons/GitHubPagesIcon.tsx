import { Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

type GitHubPagesIconProps = {
  size?: number | string;
  className?: string;
};

/**
 * Legible glyph for GitHub Pages at small tile sizes:
 * the GitHub mark with a tiny globe badge (publishing / web hosting).
 */
export function GitHubPagesIcon({ size = 31, className }: GitHubPagesIconProps) {
  const dimension = typeof size === "number" ? size : Number.parseInt(String(size), 10) || 31;
  const badge = Math.round(dimension * 0.54);

  return (
    <span
      className={`relative inline-flex shrink-0 ${className ?? ""}`}
      style={{ width: dimension, height: dimension }}
      aria-hidden="true"
    >
      <FaGithub size={dimension} />
      <span
        className="absolute -right-[3px] -bottom-[3px] grid place-items-center rounded-full bg-pine-800 text-cream-50 ring-2 ring-white"
        style={{ width: badge, height: badge }}
      >
        <Globe size={Math.round(dimension * 0.32)} strokeWidth={2.6} aria-hidden="true" />
      </span>
    </span>
  );
}
