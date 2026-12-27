import { Briefcase, Building2, Calendar, GraduationCap, Landmark, Sparkles } from "lucide-react";
import { cn } from "../utils/cn";
import { education, experiences } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const practiceTracks = [
  "Leadership & Community",
  "Frontend Development",
  "Cyber Security",
  "UI/UX Design",
  "Python Programming",
];

export function ExperienceEducation() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-cream-50 py-24 md:py-32"
      aria-labelledby="experience-heading"
    >
      {/* Soft ambient décor */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-dots-pine absolute top-16 left-[5%] h-64 w-64 opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]" />
        <div className="absolute -right-32 bottom-12 h-[26rem] w-[26rem] rounded-full bg-pine-100/55 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div id="experience-heading">
          <SectionHeading
            index="05"
            eyebrow="Academic & Professional Journey"
            title={
              <>
                Education &amp; <em className="italic text-pine-700">Experience</em>
              </>
            }
            description="An academic foundation in web design and development paired with community leadership and hands-on internships across frontend engineering, UI/UX design, cybersecurity and Python."
          />
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ---------- Left column: Education + Practice Summary ---------- */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            {education.map((item, idx) => {
              const EduIcon = item.icon;
              return (
                <Reveal key={item.id} delay={idx * 100} variant="up">
                  <article
                    className="relative overflow-hidden rounded-[2rem] bg-pine-800 p-8 text-cream-100 shadow-lift md:p-9"
                    aria-label="Education"
                  >
                    <div aria-hidden="true" className="bg-dots-cream absolute inset-0 opacity-35" />
                    <div
                      aria-hidden="true"
                      className="absolute -right-16 -bottom-20 h-64 w-64 rounded-t-full border-[20px] border-cream-100/[0.08]"
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between gap-4">
                        <span className="inline-flex items-center gap-2 rounded-full border border-cream-100/20 bg-white/[0.07] px-4 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-cream-100">
                          <GraduationCap size={14} aria-hidden="true" className="text-pine-200" />
                          Education
                        </span>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-cream-100/12 text-cream-50 ring-1 ring-cream-100/20">
                          <EduIcon size={23} aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="mt-7 font-serif text-[1.95rem] leading-[1.18] font-semibold text-cream-50 md:text-[2.2rem]">
                        {item.degree}
                      </h3>

                      <p className="mt-3.5 inline-flex items-center gap-2.5 text-[15px] font-bold text-cream-100/90 md:text-base">
                        <Landmark size={16} aria-hidden="true" className="shrink-0 text-pine-300" />
                        <span>{item.institution}</span>
                      </p>

                      <div aria-hidden="true" className="my-6 h-px w-full bg-cream-100/15" />

                      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-pine-200">
                        Core Areas
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Degree focus areas">
                        {item.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="rounded-full border border-cream-100/15 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-bold text-cream-100/90"
                          >
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}

            {/* Multi-disciplinary summary card */}
            <Reveal delay={160} variant="up">
              <aside className="rounded-[1.85rem] border border-pine-900/10 bg-white/85 p-7 shadow-card backdrop-blur-sm md:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-cream-200 text-pine-800">
                    <Sparkles size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-pine-700">
                      Career Breadth
                    </p>
                    <p className="font-serif text-xl font-semibold text-pine-950">
                      Leadership &amp; Multi-Craft Internships
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.8] text-ink-soft">
                  Combining community leadership with focused internships across frontend development, UI/UX design,
                  cybersecurity and Python programming.
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Experience domains">
                  {practiceTracks.map((track) => (
                    <li
                      key={track}
                      className="rounded-full border border-pine-900/10 bg-cream-100/85 px-3 py-1 text-[11.5px] font-bold text-pine-900"
                    >
                      {track}
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>

          {/* ---------- Right column: Experience Timeline ---------- */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-extrabold uppercase tracking-[0.32em] text-pine-800">
                  <Briefcase size={15} aria-hidden="true" className="text-pine-600" />
                  Professional Experience
                </span>
                <span className="rounded-full border border-pine-900/10 bg-white px-3.5 py-1 text-[11px] font-extrabold text-pine-800 shadow-soft">
                  {experiences.length} Roles
                </span>
              </div>
            </Reveal>

            <ol
              className="relative space-y-4 before:absolute before:top-5 before:bottom-5 before:left-[1.35rem] before:w-px before:bg-pine-800/15 sm:before:left-[1.5rem]"
              aria-label="Professional experience timeline"
            >
              {experiences.map((exp, index) => {
                const ExpIcon = exp.icon;
                const isLeadership = exp.kind === "leadership";

                return (
                  <li key={exp.id}>
                    <Reveal delay={Math.min(index * 75, 420)} variant="up">
                      <div className="relative pl-14 sm:pl-16">
                        {/* Timeline icon node */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute top-5 left-0 grid h-11 w-11 place-items-center rounded-2xl ring-4 ring-cream-50 transition-colors duration-300 sm:h-12 sm:w-12",
                            isLeadership
                              ? "bg-pine-800 text-cream-50 shadow-card"
                              : "border border-pine-900/12 bg-white text-pine-800 shadow-soft",
                          )}
                        >
                          <ExpIcon size={19} strokeWidth={1.9} />
                        </span>

                        <article
                        className={cn(
                          "group rounded-[1.6rem] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-6",
                          isLeadership
                            ? "border-pine-700/25 bg-gradient-to-br from-white via-white to-pine-50/80 shadow-card"
                            : "border-pine-900/10 bg-white/90 shadow-soft hover:border-pine-600/30 hover:bg-white",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.2em]",
                              isLeadership
                                ? "bg-pine-800 text-cream-50"
                                : "border border-pine-900/10 bg-cream-100 text-pine-800",
                            )}
                          >
                            {exp.domain}
                          </span>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-pine-900/10 bg-cream-50 px-3 py-1 text-[11.5px] font-bold text-ink-soft">
                            <Calendar size={12.5} aria-hidden="true" className="text-pine-600" />
                            {exp.period}
                          </span>
                        </div>

                        <h3 className="mt-3.5 font-serif text-[1.5rem] leading-snug font-semibold text-pine-950 sm:text-[1.68rem]">
                          {exp.role}
                        </h3>

                        <p className="mt-1.5 inline-flex items-center gap-2 text-[14px] font-bold text-pine-700">
                          <Building2 size={15} aria-hidden="true" className="shrink-0 text-pine-500" />
                          <span>{exp.organization}</span>
                        </p>
                      </article>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
