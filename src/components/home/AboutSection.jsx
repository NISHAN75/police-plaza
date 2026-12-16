import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";

// Chobir dan pash ta baka (slant) korar jonno
const slantShape = { clipPath: "polygon(0 0, 92% 0, 100% 100%, 0 100%)" };

export default function AboutSection({ eyebrow, slanted = true, buttonTo = "/about" }) {
  const shape = slanted ? slantShape : undefined;

  return (
    <section className="bg-cream py-12 md:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* pichoner gold border */}
          <div
            aria-hidden="true"
            style={shape}
            className="absolute inset-0 -translate-x-2 translate-y-1 bg-gold"
          />
          {slanted && (
            <div aria-hidden="true" style={shape} className="absolute inset-0 translate-x-2 bg-gold" />
          )}
          <img
            src="/images/about/about-img.jpg"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = "/images/building-1.svg";
            }}
            alt="Front view of Police Plaza"
            style={shape}
            className="relative aspect-[5/2] min-h-60 w-full object-cover"
          />
        </motion.div>

        <div>
          <span aria-hidden="true" className="mb-4 block h-1 w-11 bg-gold" />
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold-dark">
              {eyebrow}
            </p>
          )}
          <h2 className="font-heading text-3xl font-semibold text-navy md:text-4xl">
            About <span className="text-gold">Police Plaza</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-navy/85 md:text-base">
            Police Plaza is a premier commercial complex designed to redefine
            shopping, business and leisure. With modern infrastructure,
            strategic location and world-class amenities, it offers an
            exceptional experience for everyone.
          </p>
          <Button to={buttonTo} arrow className="mt-6">
            Discover More
          </Button>
        </div>
      </Container>
    </section>
  );
}