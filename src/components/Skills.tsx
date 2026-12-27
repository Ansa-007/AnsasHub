import { Info } from "lucide-react";
import { cn } from "../utils/cn";
import { skillCategories, type SkillCategory, type SkillTone } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const toneStyles: Record<
  SkillTone,
  {
    card: string;
    index: string;
    iconWrap: string;
    title: string;
    tagline: string;
    tag: string;
    dot: string;
  }
> = {
  light: {
    card: "border-pine-900/10 bg-white shadow-card hover:shadow-lift",
    index: "text-pine-900/10",
    iconWrap: "bg-pine-800 text-cream-50 shadow-[0_14px_30px_-12px_rgba(12,59,46,0.7)]",
    title: "text-pine-950",
    tagline: "text-ink-soft",
    tag: "border-pine-900/10 bg-cream-100/80 text-pine-900 hover:-translate-y-0.5 hover:border-pine-800 hover:bg-pine-800 hover:text-cream-50",
    dot: "bg-pine-500/70",
  },
  dark: {
    card: "border-pine-700/40 bg-pine-950 text-cream-100 shadow-lift",
    index: "text-cream-100/10",
    iconWrap: "bg-pine-400/15 text-pine-300 ring-1 ring-pine-300/25",
    title: "text-cream-50",
    tagline: "text-cream-200/70",
    tag: "border-white/10 bg-white/[0.06] text-cream-100/90 hover:-translate-y-0.5 hover:border-pine-300/50 hover:bg-pine-500/25 hover:text-white",
    dot: "bg-pine-300/80",
  },
  cream: {
    card: "border-cream-400/40 bg-cream-200/80 shadow-card hover:shadow-lift",
    index: "text-pine-900/10",
    iconWrap: "bg-white text-pine-800 shadow-soft ring-1 ring-pine-900/5",
    title: "text-pine-950",
    tagline: "text-pine-950/65",
    tag: "border-white bg-white/85 text-pine-900 shadow-[0_2px_10px_-4px_rgba(8,42,33,0.25)] hover:-translate-y-0.5 hover:border-pine-800 hover:bg-pine-800 hover:text-cream-50",
    dot: "bg-pine-600/70",
  },
};

function SkillCard({ category, delay }: { category: SkillCategory; delay: number }) {
  const tone = toneStyles[category.tone];
  const Icon = category.icon;
  const isDark = category.tone === "dark";

  return (
    <Reveal delay={delay} variant="up" className="h-full">
      <article
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[1.9rem] border p-8 transition-all duration-500 hover:-translate-y-2 md:p-9",
          tone.card,
        )}
        aria-labelledby={`skill-${category.id}`}
      >
        {isDark ? (
          <div aria-hidden="true" className="bg-dots-cream pointer-events-none absolute inset-0 opacity-30" />
        ) : null}
        {isDark ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-pine-500/20 blur-3xl"
          />
        ) : null}

        <div className="relative flex items-start justify-between">
          <span className={cn("grid h-14 w-14 place-items-center rounded-2xl", tone.iconWrap)}>
            <Icon size={26} strokeWidth={1.85} aria-hidden="true" />
          </span>
          <span aria-hidden="true" className={cn("font-serif text-[4.2rem] leading-none font-bold", tone.index)}>
            {category.index}
          </span>
        </div>

        <h3 id={`skill-${category.id}`} className={cn("relative mt-6 font-serif text-[1.85rem] leading-tight font-semibold", tone.title)}>
          {category.title}
        </h3>
        <p className={cn("relative mt-2.5 text-[13.5px] leading-[1.75]", tone.tagline)}>{category.tagline}</p>

        <ul className="relative mt-7 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
          {category.skills.map((skill) => (
            <li key={skill}>
              <span
                className={cn(
                  "inline-flex cursor-default items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition-all duration-300",
                  tone.tag,
                )}
              >
                <span aria-hidden="true" className={cn("h-1 w-1 rounded-full", tone.dot)} />
                {skill}
              </span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden bg-cream-50 py-24 md:py-32"
      aria-labelledby="skills-heading"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-dots-pine absolute top-10 right-[10%] h-64 w-64 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div id="skills-heading">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title={
              <>
                Skills across three{" "}
                <em className="italic text-pine-700">crafts</em>
              </>
            }
            description="A balanced toolkit spanning web engineering, cybersecurity and UI/UX design — organised by discipline rather than inflated percentages."
          />
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} delay={index * 140} />
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-12 flex max-w-2xl items-center justify-center gap-2.5 text-center text-[13.5px] font-semibold text-ink-faint">
            <Info size={16} aria-hidden="true" className="shrink-0 text-pine-600" />
            Skills are grouped by craft instead of proficiency bars — learning and growth are continuous.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
