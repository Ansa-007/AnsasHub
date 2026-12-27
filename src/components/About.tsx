import { Quote, Sparkles, ArrowUpRight } from "lucide-react";
import { profile, interests } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32" aria-labelledby="about-heading">
      {/* Soft décor */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute top-40 -left-40 h-[26rem] w-[26rem] rounded-full bg-pine-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left — heading + pull quote */}
          <div className="lg:col-span-5">
            <div id="about-heading">
              <SectionHeading
                index="01"
                eyebrow="About Me"
                title={
                  <>
                    Building with{" "}
                    <em className="italic text-pine-700">purpose</em>, design with{" "}
                    <em className="italic text-pine-700">warmth</em>.
                  </>
                }
              />
            </div>

            <Reveal delay={180}>
              <figure className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-pine-900/10 bg-white/70 p-8 shadow-card backdrop-blur-sm md:p-9">
                <Quote
                  size={84}
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 rotate-12 text-pine-100"
                  fill="currentColor"
                  strokeWidth={0}
                />
                <blockquote className="relative">
                  <p className="font-serif text-[1.45rem] leading-[1.5] font-medium text-pine-900 italic md:text-[1.65rem]">
                    I enjoy creating websites that solve real-world user problems and designing intuitive, visually
                    appealing user experiences.
                  </p>
                </blockquote>
                <figcaption className="relative mt-6 flex items-center gap-3">
                  <span className="h-px w-10 bg-pine-600/60" aria-hidden="true" />
                  <span className="font-serif text-xl font-semibold text-pine-800">Khansa Younas</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Right — biography + current focus + interests */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="space-y-6">
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "text-[1.06rem] leading-[1.95] text-ink-soft md:text-[1.12rem] md:leading-[2]"
                        : "text-[1.06rem] leading-[1.95] text-ink-soft md:text-[1.12rem] md:leading-[2]"
                    }
                  >
                    {index === 0 ? (
                      <span className="float-left mr-3 font-serif text-[4.2rem] leading-[0.78] font-bold text-pine-700">
                        {paragraph.charAt(0)}
                      </span>
                    ) : null}
                    {index === 0 ? paragraph.slice(1) : paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Current focus — factual highlight */}
            <Reveal delay={200}>
              <div className="relative mt-9 overflow-hidden rounded-[1.75rem] bg-pine-800 p-7 text-cream-100 shadow-lift md:p-8">
                <div aria-hidden="true" className="bg-dots-cream absolute inset-0 opacity-40" />
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -bottom-20 h-64 w-64 rounded-t-full border-[22px] border-pine-400/15"
                />
                <div className="relative flex items-start gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cream-100/10 text-cream-200 ring-1 ring-cream-100/20">
                    <Sparkles size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-pine-200">
                      Currently working on
                    </p>
                    <p className="mt-2.5 text-[1.02rem] leading-[1.8] font-semibold text-cream-50 md:text-lg">
                      {profile.currentFocus}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Interest areas */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                return (
                  <Reveal key={interest.id} delay={index * 110} variant="up">
                    <article className="group h-full rounded-2xl border border-pine-900/10 bg-white/75 p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-pine-600/30 hover:bg-white hover:shadow-card">
                      <div className="flex items-center justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pine-50 text-pine-700 transition-colors duration-300 group-hover:bg-pine-800 group-hover:text-cream-50">
                          <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                        </span>
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="text-pine-700/0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pine-700/70"
                        />
                      </div>
                      <h3 className="mt-5 text-[1.15rem] font-extrabold tracking-tight text-pine-950">
                        {interest.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.75] text-ink-soft">{interest.description}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
