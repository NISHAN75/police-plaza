import { useState } from "react";
import { Building2 } from "lucide-react";
import { motion } from "framer-motion";
import Container from "./Container.jsx";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  image = "/images/hero.svg",
  ctaButtons = [],
  compact = false,
}) {
  const [imageAvailable, setImageAvailable] = useState(true);
  const highlightIndex = highlight ? title.indexOf(highlight) : -1;
  const sectionSize = compact
    ? "min-h-[420px] md:min-h-[360px]"
    : "min-h-[560px] md:min-h-[640px]";
  const containerSize = compact
    ? "min-h-[420px] md:min-h-[360px]"
    : "min-h-[560px] md:min-h-[640px]";

  return (
    <section className={`relative isolate ${sectionSize} overflow-hidden bg-navy text-white`}>
      {imageAvailable ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          onError={() => setImageAvailable(false)}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center md:object-right"
        />
      ) : (
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-navy-lighter via-navy to-navy-darker" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/60 via-transparent to-navy/10 md:hidden" />

      <Container className={`flex ${containerSize} items-center py-20`}>
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          {eyebrow && (
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light">
              <span className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading text-4xl font-semibold leading-[1.12] sm:text-5xl md:text-6xl">
            {highlightIndex < 0 ? (
              title
            ) : (
              <>
                {title.slice(0, highlightIndex)}
                <span className="text-gold-light">
                  {title.slice(highlightIndex, highlightIndex + highlight.length)}
                </span>
                {title.slice(highlightIndex + highlight.length)}
              </>
            )}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 md:text-lg">
              {subtitle}
            </p>
          )}
          {ctaButtons.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {ctaButtons.map((button, index) => (
                <span key={index}>{button}</span>
              ))}
            </div>
          )}
        </motion.div>
        {!imageAvailable && (
          <Building2
            aria-hidden="true"
            className="absolute bottom-10 right-8 hidden h-64 w-64 text-gold/20 md:block"
            strokeWidth={0.7}
          />
        )}
      </Container>
    </section>
  );
}
