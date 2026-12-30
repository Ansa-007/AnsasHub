import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  headingId?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

/** Consistent editorial section header: index + eyebrow, serif title, lede. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  headingId,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        isCenter && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.34em]",
          isDark ? "text-pine-300" : "text-pine-700",
          isCenter && "justify-center",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "font-serif text-lg font-semibold normal-case italic tracking-normal",
            isDark ? "text-pine-300/90" : "text-pine-500",
          )}
        >
          {index}
        </span>
        <span aria-hidden="true" className={cn("h-px w-9", isDark ? "bg-pine-300/50" : "bg-pine-600/50")} />
        {eyebrow}
      </p>

      <h2
        id={headingId}
        className={cn(
          "mt-5 font-serif text-[2.5rem] leading-[1.06] font-semibold tracking-[-0.01em] sm:text-5xl lg:text-[3.5rem]",
          isDark ? "text-cream-50" : "text-pine-950",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-6 text-base leading-[1.85] md:text-lg",
            isDark ? "text-cream-200/75" : "text-ink-soft",
            isCenter && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
