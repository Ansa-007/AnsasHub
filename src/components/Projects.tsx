import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, ExternalLink, Globe, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { cn } from "../utils/cn";
import { projects, contact, door2doorName, type Project } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { buttonStyles } from "../lib/styles";

const doorEnquiryHref = `mailto:${contact.email}?subject=${encodeURIComponent(
  "Door2Door — Project enquiry",
)}&body=${encodeURIComponent(
  "Hi Khansa,\n\nI would love to learn more about Door2Door and its upcoming launch.\n\nWarm regards,",
)}`;

/** Abstract arched doorway mark — atmospheric, not a product screenshot. */
function DoorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 132V58a42 42 0 0 1 84 0v74"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M30 132V60a30 30 0 0 1 60 0v72" stroke="currentColor" strokeWidth="2.5" opacity="0.45" />
      <path d="M60 30v102" stroke="currentColor" strokeWidth="2.5" opacity="0.45" />
      <circle cx="52" cy="92" r="3.4" fill="currentColor" />
      <circle cx="68" cy="92" r="3.4" fill="currentColor" />
      <path d="M8 132h104" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full bg-cream-100 py-2 pr-4 pl-3 text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-pine-900 shadow-card",
        className,
      )}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pine-500 opacity-70" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pine-700" />
      </span>
      Coming Soon
    </span>
  );
}

/** Premium presentation for the Door2Door "Coming Soon" feature. */
function ComingSoonCard({ project }: { project: Project }) {
  return (
    <article className="group relative grid overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-pine-800 via-pine-900 to-pine-950 shadow-lift lg:grid-cols-2">
      {/* ---------- Visual panel ---------- */}
      <div className="relative flex min-h-[23rem] items-center justify-center overflow-hidden md:min-h-[28rem] lg:min-h-[34rem]">
        <div aria-hidden="true" className="bg-dots-cream absolute inset-0 opacity-40" />
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-pine-500/25 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
        />
        <div aria-hidden="true" className="absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-cream-400/10 blur-3xl" />

        {/* Giant arch frame */}
        <div
          aria-hidden="true"
          className="absolute h-[78%] aspect-[3/4] rounded-t-[999px] border border-cream-100/15"
        />
        <div
          aria-hidden="true"
          className="absolute h-[64%] aspect-[3/4] rounded-t-[999px] border border-cream-100/10"
        />

        <ComingSoonBadge className="absolute top-6 left-6 md:top-8 md:left-8" />

        {/* Floating abstract shapes */}
        <span
          aria-hidden="true"
          className="anim-float absolute top-24 right-10 hidden h-10 w-10 rotate-12 rounded-2xl border border-cream-100/25 bg-white/[0.05] sm:block"
        />
        <span
          aria-hidden="true"
          className="anim-float-slow absolute bottom-16 left-10 hidden h-3 w-3 rotate-45 rounded-[3px] bg-pine-300/70 sm:block"
        />

        {/* Center lockup */}
        <div className="relative flex flex-col items-center px-8 text-center">
          <span className="grid h-24 w-24 place-items-center rounded-[1.9rem] border border-cream-100/20 bg-cream-100/[0.07] text-cream-100 shadow-lift backdrop-blur-md md:h-28 md:w-28">
            <DoorMark className="h-16 w-16 md:h-[4.5rem] md:w-[4.5rem]" />
          </span>
          <p className="mt-7 font-serif text-[4.6rem] leading-none font-bold tracking-tight text-cream-50 md:text-[6.5rem]">
            {door2doorName.prefix}
            <em className="not-italic text-pine-300">{door2doorName.accent}</em>
            {door2doorName.suffix}
          </p>
          <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.42em] text-cream-200/70">
            A New Experience Awaits
          </p>
        </div>

        {/* Hover shimmer sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-[1700ms] ease-out group-hover:translate-x-full"
        />
      </div>

      {/* ---------- Content panel ---------- */}
      <div className="relative flex flex-col justify-center p-8 md:p-12 lg:p-14">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.34em] text-pine-300">{project.kicker}</p>

        <h3 className="mt-4 font-serif text-4xl font-semibold text-cream-50 md:text-[3.4rem] md:leading-[1.05]">
          Door
          <em className="italic text-pine-300">2</em>
          Door
        </h3>

        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-pine-300/30 bg-pine-400/10 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-pine-200">
          <Clock size={14} aria-hidden="true" />
          In craft · Launching soon
        </span>

        <p className="mt-6 max-w-lg text-[1.02rem] leading-[1.9] text-cream-200/80">{project.summary}</p>

        <p className="mt-4 flex max-w-lg items-start gap-2.5 text-[13.5px] leading-relaxed text-cream-200/55">
          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pine-300/70" />
          Details, screenshots and the full case study will be shared here at launch — no placeholders pretending to be
          final work.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href={doorEnquiryHref} className={buttonStyles.cream}>
            Ask About Door2Door
            <Send size={16} aria-hidden="true" />
          </a>
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles.ghostLight}
          >
            <FaGithub size={17} aria-hidden="true" />
            GitHub Profile
            <ArrowUpRight size={15} aria-hidden="true" className="opacity-70" />
          </a>
        </div>
      </div>
    </article>
  );
}

/** Bespoke line-art emblem for phishing-awareness training. */
function PhishingAlertMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <rect x="16" y="30" width="88" height="62" rx="12" stroke="currentColor" strokeWidth="4.2" />
      <path
        d="M22 38l38 27 38-27"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
      <path
        d="M60 14l22 9v15c0 14.5-9.4 25.8-22 30-12.6-4.2-22-15.5-22-30V23l22-9z"
        fill="#082a21"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M60 28v13" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
      <circle cx="60" cy="49.5" r="2.6" fill="currentColor" />
    </svg>
  );
}

/** Bespoke line-art emblem for interactive cyber-shield training. */
function CyberShieldMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M60 12l40 16v27c0 26.2-16.9 45.8-40 53-23.1-7.2-40-26.8-40-53V28l40-16z"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinejoin="round"
      />
      <path
        d="M60 25l27 11v18.5c0 17.8-11.4 31.3-27 36.5-15.6-5.2-27-18.7-27-36.5V36l27-11z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
        opacity="0.45"
      />
      <path
        d="M46 59.5l9.5 9.5L76 48.5"
        stroke="currentColor"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Editorial showcase card for shipped, live projects. */
function LiveProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative grid overflow-hidden rounded-[2.25rem] border border-white/12 bg-gradient-to-br from-pine-900/90 via-pine-900/75 to-pine-950 shadow-lift transition-all duration-500 hover:-translate-y-1.5 hover:border-pine-300/30 lg:grid-cols-12">
      {/* ---------- Visual identity panel ---------- */}
      <div className="relative flex min-h-[20rem] flex-col items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-pine-800/75 via-pine-900 to-pine-950 p-8 md:min-h-[24rem] md:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
          />
        ) : (
          <>
            <div aria-hidden="true" className="bg-dots-cream absolute inset-0 opacity-35" />
            <div
              aria-hidden="true"
              className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-pine-500/20 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
            />
            <div
              aria-hidden="true"
              className="absolute h-64 w-64 rounded-full border border-cream-100/10 sm:h-72 sm:w-72"
            />
            <div
              aria-hidden="true"
              className="absolute h-48 w-48 rounded-full border border-cream-100/[0.07] sm:h-56 sm:w-56"
            />

            {/* Live badge + project index */}
            <div className="absolute inset-x-6 top-6 flex items-center justify-between md:inset-x-8 md:top-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-pine-300/35 bg-pine-400/15 py-1.5 pr-3.5 pl-2.5 text-[10px] font-extrabold uppercase tracking-[0.24em] text-pine-200 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-pine-300" aria-hidden="true" />
                Live Demo
              </span>
              {project.index ? (
                <span aria-hidden="true" className="font-serif text-4xl leading-none font-bold text-cream-100/15">
                  {project.index}
                </span>
              ) : null}
            </div>

            {/* Center emblem + wordmark */}
            <div className="relative my-auto flex flex-col items-center pt-10 text-center">
              <span className="grid h-22 w-22 place-items-center rounded-[1.7rem] border border-cream-100/20 bg-cream-100/[0.07] text-cream-100 shadow-lift backdrop-blur-md transition-transform duration-500 group-hover:scale-105 md:h-24 md:w-24">
                {project.emblem === "phishing-alert" ? (
                  <PhishingAlertMark className="h-14 w-14 md:h-16 md:w-16" />
                ) : project.emblem === "cyber-shield" ? (
                  <CyberShieldMark className="h-14 w-14 md:h-16 md:w-16" />
                ) : (
                  <span className="font-serif text-5xl font-bold text-cream-50">{project.name.charAt(0)}</span>
                )}
              </span>

              <p className="mt-6 font-serif text-3xl leading-tight font-bold tracking-tight text-cream-50 md:text-4xl">
                {project.name}
              </p>

              {project.liveUrl && project.liveDisplay ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream-100/15 bg-white/[0.05] px-3.5 py-1.5 text-[11.5px] font-bold text-cream-200/85 transition-colors duration-300 hover:border-cream-100/45 hover:bg-white/10 hover:text-cream-50"
                >
                  <Globe size={13} aria-hidden="true" className="text-pine-300" />
                  <span>{project.liveDisplay}</span>
                  <ArrowUpRight size={13} aria-hidden="true" className="opacity-75" />
                </a>
              ) : null}
            </div>

            {/* Hover shimmer sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-[1700ms] ease-out group-hover:translate-x-full"
            />
          </>
        )}
      </div>

      {/* ---------- Details panel ---------- */}
      <div className="relative flex flex-col justify-center p-8 md:p-11 lg:col-span-7 lg:p-12">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.34em] text-pine-300">{project.kicker}</p>

        <h3 className="mt-3 font-serif text-3xl font-semibold text-cream-50 sm:text-4xl md:text-[2.75rem] md:leading-[1.08]">
          {project.name}
        </h3>

        {project.subtitle ? (
          <p className="mt-1.5 font-serif text-xl font-medium italic text-pine-300 md:text-2xl">{project.subtitle}</p>
        ) : null}

        <p className="mt-5 text-[1rem] leading-[1.88] text-cream-200/80">
          {project.description ?? project.summary}
        </p>

        {/* Technologies Used */}
        {project.tags?.length ? (
          <div className="mt-7">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-pine-300">
              Technologies Used
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.name} technologies used`}>
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-bold text-cream-100/90"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-pine-300" />
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Key Features */}
        {project.features?.length ? (
          <div className="mt-7">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-pine-300">Features</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2" aria-label={`${project.name} features`}>
              {project.features.map((feature) => (
                <li
                  key={feature.title}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                >
                  <CheckCircle2
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-pine-300"
                  />
                  <span className="text-[13px] leading-snug">
                    <strong className="font-extrabold text-cream-50">{feature.title}:</strong>{" "}
                    <span className="text-cream-200/75">{feature.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Links */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.cream}>
              Live Demo
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.ghostLight}>
              <FaGithub size={17} aria-hidden="true" />
              GitHub Repo
              <ArrowUpRight size={15} aria-hidden="true" className="opacity-75" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden bg-pine-950 py-24 text-cream-100 md:py-32"
      aria-labelledby="projects-heading"
    >
      {/* Ambient décor */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full bg-pine-700/20 blur-[120px]" />
        <div className="bg-dots-cream absolute inset-0 opacity-[0.18]" />
        <span className="text-stroke-cream pointer-events-none absolute -bottom-10 left-1/2 hidden -translate-x-1/2 select-none font-serif text-[22vw] leading-none font-bold whitespace-nowrap opacity-60 lg:block">
          WORK
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div id="projects-heading">
          <SectionHeading
            index="04"
            eyebrow="Selected Work"
            tone="dark"
            title={
              <>
                Featured <em className="italic text-pine-300">Projects</em>
              </>
            }
            description="A curated selection of work in progress and shipped experiences. Door2Door opens the collection — with more case studies on the way."
          />
        </div>

        <div className="mt-14 space-y-10">
          {projects.map((project, index) => (
            <Reveal key={project.id} variant="zoom" delay={index * 120}>
              {project.status === "coming-soon" ? (
                <ComingSoonCard project={project} />
              ) : (
                <LiveProjectCard project={project} />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-[1.75rem] border border-white/10 bg-white/[0.04] px-8 py-8 text-center backdrop-blur-sm md:flex-row md:text-left">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-cream-50 md:text-3xl">
                More projects are joining the collection
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-200/70">
                New work is added carefully — only when it is ready to be shown. If you would like to collaborate on
                the next one, the door is open.
              </p>
            </div>
            <a href="#contact" className={cn(buttonStyles.cream, "shrink-0")}>
              Start a Conversation
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
