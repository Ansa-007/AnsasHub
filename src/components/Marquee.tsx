const words = [
  "Web Engineering",
  "UI/UX Design",
  "Cybersecurity",
  "DevOps Fundamentals",
  "Responsive Design",
  "Design Systems",
];

/** Elegant dark strip with an infinite keyword marquee (pauses on hover). */
export function Marquee() {
  const sequence = [...words, ...words];

  return (
    <div className="marquee-hover-pause relative overflow-hidden border-y border-pine-900/40 bg-pine-900 py-5" aria-hidden="true">
      <div className="anim-marquee flex w-max items-center">
        {sequence.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center">
            <span className="px-7 text-[12px] font-extrabold uppercase tracking-[0.34em] text-cream-100/85">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 rounded-[2px] bg-pine-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
