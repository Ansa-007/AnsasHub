import { useState, type ReactNode } from "react";
import { Mail, Copy, Check, ArrowUpRight, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { contact, profile } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SocialLinks } from "./SocialLinks";
import { buttonStyles } from "../lib/styles";

const collaborationTopics = ["Web Engineering", "UI/UX Design", "Cybersecurity", "DevOps"];

function useCopyEmail() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = contact.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* Clipboard unavailable — the mailto link remains a fully working fallback. */
    }
  };

  return { copied, copyEmail };
}

function RowIcon({ children }: { children: ReactNode }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pine-800 text-cream-50 shadow-[0_14px_30px_-14px_rgba(12,59,46,0.8)] transition-colors duration-300 group-hover:bg-pine-700 md:h-14 md:w-14">
      {children}
    </span>
  );
}

export function Contact() {
  const { copied, copyEmail } = useCopyEmail();

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32" aria-labelledby="contact-heading">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -bottom-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-pine-100/60 blur-3xl" />
        <div className="absolute top-24 -right-32 h-[26rem] w-[26rem] rounded-full bg-cream-300/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left — heading + direct channels */}
          <div>
            <div id="contact-heading">
              <SectionHeading
                index="06"
                eyebrow="Contact"
                title={
                  <>
                    Let&apos;s create something{" "}
                    <em className="italic text-pine-700">meaningful</em> together
                  </>
                }
                description="Have a project in mind, a role to discuss, or an idea worth building? I would love to hear from you — reach out through any channel below."
              />
            </div>

            <div className="mt-10 space-y-4">
              {/* Email row with copy action */}
              <Reveal delay={80}>
                <div className="flex items-center gap-2 rounded-[1.5rem] border border-pine-900/10 bg-white/80 p-3 shadow-soft backdrop-blur transition-all duration-300 hover:border-pine-600/30 hover:shadow-card md:gap-3 md:p-4">
                  <a href={contact.emailHref} className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl px-2 py-2 md:gap-5 md:px-3">
                    <RowIcon>
                      <Mail size={22} aria-hidden="true" />
                    </RowIcon>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-ink-faint">
                        Email me
                      </span>
                      <span
                        className="mt-1 block truncate text-[15px] font-extrabold text-pine-950 transition-colors group-hover:text-pine-700 md:text-lg"
                        title={contact.email}
                      >
                        {contact.email}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className="hidden shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine-700 sm:block"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-live="polite"
                    aria-label={copied ? "Email address copied" : "Copy email address"}
                    className={buttonStyles.copy}
                  >
                    {copied ? <Check size={15} aria-hidden="true" className="text-pine-600" /> : <Copy size={15} aria-hidden="true" />}
                    <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
              </Reveal>

              {/* GitHub */}
              <Reveal delay={150}>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[1.5rem] border border-pine-900/10 bg-white/80 p-5 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-pine-600/30 hover:shadow-card md:gap-5 md:p-6"
                >
                  <RowIcon>
                    <FaGithub size={23} aria-hidden="true" />
                  </RowIcon>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-ink-faint">
                      GitHub
                    </span>
                    <span className="mt-1 block truncate text-[15px] font-extrabold text-pine-950 transition-colors group-hover:text-pine-700 md:text-lg">
                      {contact.githubDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine-700"
                  />
                </a>
              </Reveal>

              {/* LinkedIn */}
              <Reveal delay={220}>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[1.5rem] border border-pine-900/10 bg-white/80 p-5 shadow-soft backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-pine-600/30 hover:shadow-card md:gap-5 md:p-6"
                >
                  <RowIcon>
                    <FaLinkedin size={23} aria-hidden="true" />
                  </RowIcon>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-ink-faint">
                      LinkedIn
                    </span>
                    <span className="mt-1 block truncate text-[15px] font-extrabold text-pine-950 transition-colors group-hover:text-pine-700 md:text-lg">
                      {contact.linkedinDisplay}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pine-700"
                  />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Right — invitation card */}
          <Reveal variant="right" delay={180}>
            <aside className="relative overflow-hidden rounded-[2.25rem] bg-pine-800 p-9 text-cream-100 shadow-lift md:p-12">
              <div aria-hidden="true" className="bg-dots-cream absolute inset-0 opacity-35" />
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-pine-400/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-20 h-72 w-72 rounded-t-full border-[20px] border-cream-100/[0.07]"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-cream-100/20 bg-white/[0.06] px-4 py-2 text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-cream-200">
                  <Sparkles size={14} aria-hidden="true" className="text-cream-300" />
                  Open to conversations
                </span>

                <h3 className="mt-7 font-serif text-[2.1rem] leading-[1.12] font-semibold text-cream-50 md:text-[2.7rem]">
                  Let&apos;s talk about your next idea
                </h3>

                <p className="mt-5 text-[1rem] leading-[1.9] text-cream-200/85">
                  Whether it is a storefront that needs to feel effortless, an interface that needs clarity, or a
                  security-minded review — I would be glad to listen. I am currently crafting{" "}
                  <span className="font-bold text-cream-50">{profile.currentFocus}</span>
                </p>

                <ul className="mt-7 flex flex-wrap gap-2" aria-label="Collaboration interests">
                  {collaborationTopics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full border border-cream-100/15 bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-bold text-cream-100/90"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                  <a href={contact.emailHref} className={buttonStyles.cream}>
                    <Mail size={17} aria-hidden="true" />
                    Send Me an Email
                  </a>
                  <SocialLinks tone="dark" size="md" />
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
