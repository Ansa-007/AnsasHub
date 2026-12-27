import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { navLinks, profile, contact } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { SocialLinks } from "./SocialLinks";
import { buttonStyles } from "../lib/styles";

const sectionIds = navLinks.map((link) => link.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /* Compact, frosted bar once the page is scrolled. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mobile menu: lock scroll, close on Escape, move focus to close. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      // Simple focus trap inside the mobile menu panel.
      if (event.key === "Tab" && open) {
        const panel = document.getElementById("mobile-menu-panel");
        const focusables = panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey && (active === first || !panel?.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-pine-900/10 bg-cream-100/85 shadow-[0_10px_36px_-22px_rgba(8,42,33,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-[5.5rem] lg:px-12">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — back to the top`}
        >
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-pine-800 font-serif text-xl font-bold text-cream-50 shadow-card ring-1 ring-pine-950/20 transition-transform duration-300 group-hover:-rotate-6">
            {profile.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.35rem] font-bold tracking-tight text-pine-950">
              {profile.name}
            </span>
            <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.42em] text-ink-faint">
              Portfolio
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "true" : undefined}
              className={cn(
                "nav-link text-[13.5px] font-bold tracking-wide transition-colors duration-300",
                active === link.id ? "is-active text-pine-800" : "text-ink-soft hover:text-pine-800",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className={cn(buttonStyles.primary, "hidden !px-6 !py-3 text-[13px] md:inline-flex")}>
            Let&apos;s Talk
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover/btn:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-pine-900/15 bg-white/70 text-pine-900 shadow-soft transition-colors duration-300 hover:bg-pine-800 hover:text-cream-50 lg:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>

      {/* Mobile full-screen menu — outside <header> so backdrop-blur never traps fixed inset-0 */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn("fixed inset-0 z-[70] lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")}
      >
        <div
          className={cn(
            "absolute inset-0 bg-pine-950/45 transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />

        <div
          id="mobile-menu-panel"
          className={cn(
            "absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream-100 shadow-lift transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-pine-100/70 blur-2xl"
          />

          <div className="relative flex items-center justify-between px-6 pt-6">
            <span className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-pine-800 font-serif text-lg font-bold text-cream-50">
                {profile.initials}
              </span>
              <span className="font-serif text-xl font-bold text-pine-950">{profile.firstName}</span>
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-pine-900/15 bg-white text-pine-900 transition-all duration-300 hover:rotate-90 hover:bg-pine-800 hover:text-cream-50"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav className="relative flex flex-col gap-0.5 px-6 pt-6" aria-label="Mobile primary">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === link.id ? "true" : undefined}
                style={{ transitionDelay: open ? `${120 + index * 60}ms` : "0ms" }}
                className={cn(
                  "group flex items-baseline gap-4 border-b border-pine-900/10 py-3.5 transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                )}
              >
                <span className="font-serif text-sm font-semibold italic text-pine-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-serif text-[2.1rem] leading-none font-semibold transition-colors duration-300",
                    active === link.id ? "italic text-pine-700" : "text-pine-950 group-hover:text-pine-700",
                  )}
                >
                  {link.label}
                </span>
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="ml-auto -translate-x-2 text-pine-600 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </a>
            ))}
          </nav>

          <div className="relative mt-auto px-6 pt-8 pb-8">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-ink-faint">Connect</p>
            <SocialLinks className="mt-4" />
            <a
              href={contact.emailHref}
              onClick={() => setOpen(false)}
              className="mt-5 block break-all text-sm font-bold text-pine-800 transition-colors hover:text-pine-600"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
