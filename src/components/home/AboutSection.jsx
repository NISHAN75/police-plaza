import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";

// Chobir bam pash ta baka (slant) korar jonno
const slantShape = { clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)" };

export default function AboutSection({ eyebrow, slanted = true, buttonTo = "/about" }) {
  const shape = slanted ? slantShape : undefined;

  return (
    <section className="bg-cream py-12 md:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.25fr]">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative lg:order-last"
        >
          {/* pichoner gold border */}
          <div
            aria-hidden="true"
            style={shape}
            className="absolute inset-0 translate-x-2 translate-y-1 bg-gold"
          />
          {slanted && (
            <div aria-hidden="true" style={shape} className="absolute inset-0 -translate-x-2 bg-gold" />
          )}
          <img
            src="/images/about/about-img.jpg"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = "/images/building-1.svg";
            }}
            alt="Front view of Police Plaza Sreenagar, Munshigonj"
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
            About <span className="text-gold">Police Plaza Sreenagar, Munshigonj</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-navy/85 md:text-base">
            Sreenagar Police Plaza, Munshigonj (PPS) is going to be a World Class Shopping Centre at the Heart of Sreenagar Bazar with all the modern facilities exist. This shopping center is located at the next Dhaka-Mawa Highway, beside post office and middle of Sreenagar Bazar. This will be an 'iconic and landmark building at Sreenagar, Munshigonj. All the investment of this project will be safe, secured and the value of investment will increase hugely within very short period. The future of elite shopping experience is the Police Plaza Sreenagar, Munshigonj.
          </p>
          <Button to={buttonTo} arrow className="mt-6">
            Discover More
          </Button>
        </div>
      </Container>
    </section>
  );
}