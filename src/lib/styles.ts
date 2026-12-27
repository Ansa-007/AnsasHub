/**
 * Shared button class strings. Keeping them here lets every CTA stay
 * visually consistent while remaining plain Tailwind classes (scanned by JIT).
 */
const btnBase =
  "group/btn inline-flex select-none items-center justify-center gap-2.5 rounded-full text-sm font-extrabold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100";

export const buttonStyles = {
  primary: `${btnBase} bg-pine-800 px-7 py-4 text-cream-50 shadow-[0_18px_40px_-16px_rgba(12,59,46,0.7)] hover:-translate-y-0.5 hover:bg-pine-700 hover:shadow-[0_24px_48px_-16px_rgba(12,59,46,0.75)] active:translate-y-0`,
  outline: `${btnBase} border-2 border-pine-800/25 bg-white/40 px-7 py-[14px] text-pine-900 backdrop-blur-sm hover:-translate-y-0.5 hover:border-pine-800 hover:bg-pine-800 hover:text-cream-50 active:translate-y-0`,
  cream: `${btnBase} bg-cream-100 px-7 py-4 text-pine-900 shadow-[0_18px_42px_-16px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 hover:bg-white active:translate-y-0 focus-visible:ring-cream-300 focus-visible:ring-offset-pine-800`,
  ghostLight: `${btnBase} border border-white/25 bg-white/[0.04] px-7 py-[15px] text-cream-100 backdrop-blur-sm hover:-translate-y-0.5 hover:border-cream-100/60 hover:bg-white/10`,
  copy: "inline-flex items-center gap-2 rounded-full border border-pine-900/15 bg-white px-4 py-2 text-xs font-extrabold text-pine-800 transition-all duration-300 hover:border-pine-700 hover:bg-pine-800 hover:text-cream-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-500 focus-visible:ring-offset-2",
};
