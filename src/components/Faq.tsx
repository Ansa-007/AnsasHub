import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../utils/cn";
import { faqs } from "../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Editorial FAQ section aligned with FAQPage JSON-LD for AEO & VEO.
 */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden bg-cream-100 py-20 md:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          headingId="faq-heading"
          index="06"
          eyebrow="Quick Answers"
          align="center"
          title={
            <>
              Frequently Asked <em className="italic text-pine-700">Questions</em>
            </>
          }
          description="Clear answers about Khansa Younas, SKA Community, location, and technical capabilities."
        />

        <div className="mt-12 space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} delay={index * 70} variant="up">
                <div className="overflow-hidden rounded-[1.5rem] border border-pine-900/10 bg-white/80 shadow-soft backdrop-blur-sm transition-colors duration-300 hover:border-pine-600/25">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8 md:py-6"
                    >
                      <span className="font-serif text-[1.35rem] leading-snug font-semibold text-pine-950 md:text-[1.5rem]">
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-pine-900/10 bg-cream-100 text-pine-800 transition-transform duration-300",
                          isOpen && "rotate-180 bg-pine-800 text-cream-50",
                        )}
                        aria-hidden="true"
                      >
                        <ChevronDown size={18} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${faq.id}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-pine-900/10 px-6 pt-4 pb-6 text-[15px] leading-[1.85] text-ink-soft md:px-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
