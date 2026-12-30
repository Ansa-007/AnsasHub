import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";
import { ProfilePortrait } from "./ProfilePortrait";
import { buttonStyles } from "../lib/styles";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24 md:pt-32"
      aria-label="Introduction"
    >
      {/* Ambient background décor */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 h-[36rem] w-[36rem] rounded-full bg-pine-100/70 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-cream-300/40 blur-3xl" />
        <div className="bg-dots-pine absolute top-24 left-[6%] h-72 w-72 opacity-70 [mask-image:radial-gradient(closest-side,black,transparent)]" />
        <div className="bg-dots-pine absolute right-[4%] bottom-24 hidden h-56 w-56 opacity-50 [mask-image:radial-gradient(closest-side,black,transparent)] lg:block" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:px-12">
        {/* Copy — second on mobile so the portrait leads, first on desktop */}
        <div className="order-2 lg:order-1">
          <Reveal>
            <p className="inline-flex items-center gap-3 rounded-full border border-pine-900/10 bg-white/60 py-2 pr-5 pl-2.5 shadow-soft backdrop-blur">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-pine-800 text-cream-50">
                <Sparkles size={13} aria-hidden="true" />
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-pine-800">
                Hello &amp; welcome
              </span>
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 font-serif text-[clamp(3.1rem,7.2vw,5.6rem)] leading-[0.98] font-semibold tracking-[-0.015em] text-pine-950">
              Khansa{" "}
              <span className="relative inline-block whitespace-nowrap italic text-pine-700">
                Younas
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2.5 left-0 h-3 w-full text-cream-500"
                >
                  <path
                    d="M3 13C62 5 152 3 297 9"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5" aria-label="Professional titles">
              {profile.roles.map((role, index) => (
                <li key={role} className="flex items-center gap-4">
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.19em] text-pine-700 md:text-[13.5px]">
                    {role}
                  </span>
                  {index < profile.roles.length - 1 && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 rounded-[2px] bg-cream-500" />
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={260}>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-[1.85] text-ink-soft md:text-lg">
              {profile.heroIntro}
            </p>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#projects" className={buttonStyles.primary}>
                View My Work
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </a>
              <a href="#contact" className={buttonStyles.outline}>
                <Mail size={17} aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <div className="mt-11 flex flex-wrap items-center gap-5">
              <SocialLinks />
              <span aria-hidden="true" className="hidden h-8 w-px bg-pine-900/15 sm:block" />
              <p className="text-sm font-semibold text-ink-faint">
                {profile.location} · {profile.communityRole}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Portrait — leads on mobile, sits right on desktop */}
        <Reveal variant="zoom" delay={220} className="order-1 relative py-2 lg:order-2 lg:py-10">
          <ProfilePortrait />
        </Reveal>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll down to the About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-pine-800/60 transition-colors duration-300 hover:text-pine-800 md:flex"
      >
        <span className="text-[10px] font-extrabold uppercase tracking-[0.34em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-current p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
