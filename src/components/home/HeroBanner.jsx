import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";

export default function HeroBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <img
        src="/images/hero.jpg"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = "/images/banner/banner-img-01.jpg";
        }}
        alt="Police Plaza Sreenagar, Munshigonj building at dusk"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-darker via-navy/80 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-navy/40 md:hidden" />

      <Container className="flex min-h-[440px] items-center pb-10 pt-24 md:min-h-[460px]">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span aria-hidden="true" className="mb-4 block h-1 w-14 bg-gold" />
          <h1 className="font-heading text-4xl font-semibold leading-[1.15] lg:text-5xl">
            A Destination
            <span className="block text-gold-light">Beyond Expectations.</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-white/85">
            Police Plaza Sreenagar, Munshigonj — a premium commercial real estate and shopping
            destination, where business, lifestyle and opportunity come
            together.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button to="/projects/l1" arrow>
              Explore Our Projects
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}