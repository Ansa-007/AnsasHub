import { Code2, Palette, Sparkles } from "lucide-react";
import profileImageWebp from "../assets/khansa-younas.webp";
import profileImageJpg from "../assets/khansa-younas.jpg";

/**
 * Hero portrait area. The illustration is an elegant stand-in portrait;
 * replace src/assets/khansa-younas.jpg with a real photograph at any time.
 */
export function ProfilePortrait() {
  return (
    <div className="relative mx-auto w-44 max-w-full sm:w-64 lg:w-full lg:max-w-[26rem]">
      {/* Offset outline frame */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -translate-x-4 translate-y-5 rounded-t-[999px] rounded-b-[2.25rem] border border-pine-700/25 md:-translate-x-6 md:translate-y-6"
      />

      {/* Arch-shaped portrait */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] bg-pine-100 shadow-lift ring-1 ring-pine-950/10">
        <picture>
          <source srcSet={profileImageWebp} type="image/webp" />
          <img
            src={profileImageJpg}
            alt="Editorial portrait of Khansa Younas — Web Developer, UI/UX Designer, and Co-founder of SKA Community from Gujranwala, Punjab, Pakistan"
            width={800}
            height={800}
            className="h-full w-full object-cover object-[50%_16%] transition-transform duration-[1800ms] ease-out hover:scale-[1.045]"
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-pine-950/20 via-transparent to-transparent"
        />
      </div>

      {/* Floating credential — engineering */}
      <div className="anim-float absolute -left-3 top-10 hidden items-center gap-3 rounded-2xl border border-pine-900/10 bg-white/90 px-4 py-3 shadow-card backdrop-blur-md sm:-left-8 sm:flex md:-left-12">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pine-800 text-cream-50">
          <Code2 size={18} aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-[13.5px] font-extrabold text-pine-950">Web Engineer</span>
          <span className="block text-[11px] font-semibold text-ink-faint">React · TypeScript</span>
        </span>
      </div>

      {/* Floating credential — design */}
      <div
        className="anim-float-slow absolute -right-2 bottom-16 hidden items-center gap-3 rounded-2xl border border-pine-900/10 bg-white/90 px-4 py-3 shadow-card backdrop-blur-md sm:-right-6 sm:flex md:-right-10"
        style={{ animationDelay: "1.4s" }}
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream-200 text-pine-800">
          <Palette size={18} aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-[13.5px] font-extrabold text-pine-950">UI/UX Designer</span>
          <span className="block text-[11px] font-semibold text-ink-faint">Figma · Prototyping</span>
        </span>
      </div>

      {/* Rotating circular monogram stamp */}
      <div className="absolute -bottom-9 left-0 hidden h-24 w-24 place-items-center sm:left-2 sm:grid md:-left-12 md:h-32 md:w-32">
        <div className="anim-spin-slower absolute inset-0" aria-hidden="true">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <path
                id="ky-circle-path"
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                fill="none"
              />
            </defs>
            <text className="fill-pine-800 text-[8.4px] font-extrabold uppercase" style={{ letterSpacing: "0.34em" }}>
              <textPath href="#ky-circle-path">Khansa Younas · Portfolio ·</textPath>
            </text>
          </svg>
        </div>
        <span className="relative grid h-12 w-12 place-items-center rounded-full bg-pine-800 text-cream-50 shadow-card ring-4 ring-cream-100 md:h-14 md:w-14">
          <Sparkles size={20} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
