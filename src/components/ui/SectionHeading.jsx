export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  align = "left",
  className = "",
}) {
  const highlightIndex = highlight ? title.indexOf(highlight) : -1;
  const centered = align === "center";

  return (
    <div className={`${centered ? "text-center" : "text-left"} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-gold ${centered ? "justify-center" : ""}`}
        >
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-heading text-3xl font-semibold leading-tight text-navy md:text-4xl lg:text-5xl">
        {highlightIndex < 0 ? (
          title
        ) : (
          <>
            {title.slice(0, highlightIndex)}
            <span className="text-gold">
              {title.slice(highlightIndex, highlightIndex + highlight.length)}
            </span>
            {title.slice(highlightIndex + highlight.length)}
          </>
        )}
      </h2>
    </div>
  );
}
