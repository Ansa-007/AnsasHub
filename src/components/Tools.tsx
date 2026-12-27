import type { CSSProperties } from "react";
import { tools } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Tools() {
  return (
    <section id="tools" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32" aria-labelledby="tools-heading">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 -right-32 h-[24rem] w-[24rem] rounded-full bg-pine-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div id="tools-heading">
          <SectionHeading
            index="03"
            eyebrow="Toolbox"
            title={
              <>
                Tools &amp; <em className="italic text-pine-700">Technologies</em>
              </>
            }
            description="The instruments I reach for to design, build, deploy and secure — from the first wireframe to production hosting."
          />
        </div>

        <Reveal delay={140}>
          <ul
            className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-7"
            aria-label="Tools and technologies"
          >
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <li key={tool.name}>
                  <div
                    className="tool-tile group flex h-full flex-col items-center justify-center gap-3.5 rounded-2xl border border-pine-900/10 bg-white/80 px-3 py-7 text-center shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-pine-600/30 hover:bg-white hover:shadow-card"
                    style={
                      {
                        "--tool-color": tool.color,
                        "--tool-muted": "#104C3B",
                        transitionDelay: `${(index % 7) * 20}ms`,
                      } as CSSProperties
                    }
                  >
                    <Icon className="tool-icon" size={31} aria-hidden="true" />
                    <span className="text-[12.5px] leading-snug font-extrabold text-ink-soft transition-colors duration-300 group-hover:text-pine-950">
                      {tool.name}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-10 text-center text-[13px] font-semibold text-ink-faint">
            Git &amp; GitHub for version control · Figma, FigJam &amp; Whimsical for design · Vercel, Render, Neon
            &amp; GitHub Pages for deployment.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
