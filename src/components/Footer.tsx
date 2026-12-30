import { ArrowUp, Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { navLinks, profile, contact } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden bg-pine-950 text-cream-200/80" aria-label="Site footer">
      {/* Top hairline glow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pine-400/60 to-transparent"
      />
      <div aria-hidden="true" className="bg-dots-cream absolute inset-0 opacity-[0.12]" />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-pine-700/25 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-12 md:gap-10">
            {/* Brand */}
            <div className="md:col-span-5">
              <a href="#home" className="group flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-100 font-serif text-xl font-bold text-pine-900 shadow-card transition-transform duration-300 group-hover:-rotate-6">
                  {profile.initials}
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-2xl font-bold text-cream-50">{profile.name}</span>
                  <span className="mt-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.38em] text-pine-300">
                    Web · Design · Security
                  </span>
                </span>
              </a>

              <p className="mt-6 max-w-sm text-[14.5px] leading-[1.9] text-cream-200/65">
                Khansa Younas — Web Developer, UI/UX Designer, Cybersecurity Enthusiast &amp; Co-founder of SKA Community
                in Gujranwala, Punjab, Pakistan.
              </p>

              <ul className="mt-7 flex items-center gap-3" aria-label="Social links">
                <li>
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="GitHub profile"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/15 bg-white/[0.05] text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-cream-100 hover:bg-cream-100 hover:text-pine-900"
                  >
                    <FaGithub size={18} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label="LinkedIn profile"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/15 bg-white/[0.05] text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-cream-100 hover:bg-cream-100 hover:text-pine-900"
                  >
                    <FaLinkedin size={18} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.emailHref}
                    aria-label="Send an email"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/15 bg-white/[0.05] text-cream-100 transition-all duration-300 hover:-translate-y-1 hover:border-cream-100 hover:bg-cream-100 hover:text-pine-900"
                  >
                    <Mail size={18} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Navigate */}
            <nav className="md:col-span-3" aria-label="Footer navigation">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.32em] text-cream-100">Navigate</h3>
              <ul className="mt-6 space-y-3.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="group inline-flex items-center gap-2.5 text-[14.5px] font-semibold text-cream-200/65 transition-colors duration-300 hover:text-cream-50"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-pine-400/60 transition-all duration-300 group-hover:w-6 group-hover:bg-pine-300"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Connect */}
            <div className="md:col-span-4">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.32em] text-cream-100">Connect</h3>
              <address className="not-italic">
                <ul className="mt-6 space-y-4 text-[14.5px]">
                  <li>
                    <a
                      href={contact.emailHref}
                      className="group flex items-start gap-3 font-semibold text-cream-200/65 transition-colors hover:text-cream-50"
                    >
                      <Mail size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-pine-300" />
                      <span className="break-all">{contact.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="group flex items-start gap-3 font-semibold text-cream-200/65 transition-colors hover:text-cream-50"
                    >
                      <FaGithub size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-pine-300" />
                      <span className="break-all">{contact.githubDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="group flex items-start gap-3 font-semibold text-cream-200/65 transition-colors hover:text-cream-50"
                    >
                      <FaLinkedin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-pine-300" />
                      <span className="break-all">{contact.linkedinDisplay}</span>
                    </a>
                  </li>
                </ul>
              </address>

              <button
                type="button"
                onClick={scrollToTop}
                className="group mt-8 inline-flex items-center gap-3 rounded-full border border-cream-100/20 bg-white/[0.05] py-2.5 pr-3 pl-6 text-[13px] font-extrabold text-cream-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-cream-100/60 hover:bg-cream-100 hover:text-pine-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-300 focus-visible:ring-offset-2 focus-visible:ring-offset-pine-950"
              >
                Back to top
                <span className="grid h-8 w-8 place-items-center rounded-full bg-pine-500/25 text-pine-200 transition-all duration-300 group-hover:bg-pine-800 group-hover:text-cream-50">
                  <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 py-8 text-center md:flex-row md:text-left">
          <p className="text-[13px] font-semibold text-cream-200/60">
            © {year} <span className="font-bold text-cream-100">Khansa Younas</span>. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-cream-200/50">
            Designed &amp; built with
            <Heart size={13} aria-hidden="true" className="fill-pine-400 text-pine-400" />
            using React · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
