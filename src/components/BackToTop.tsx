import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "../utils/cn";

/** Floating back-to-top button, revealed after the visitor scrolls down. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        "fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-cream-100/25 bg-pine-800 text-cream-50 shadow-lift transition-all duration-300 hover:-translate-y-1 hover:bg-pine-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 md:right-8 md:bottom-8",
        show ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-90 opacity-0",
      )}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  );
}
