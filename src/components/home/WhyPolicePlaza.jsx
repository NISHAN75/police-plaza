import { motion } from "framer-motion";
import { Building2, Gem, Handshake, MapPin } from "lucide-react";
import Container from "../ui/Container.jsx";
import LineHeading from "./LineHeading.jsx";

// Home page er text
const homeReasons = [
  { icon: MapPin, title: "Prime Location", text: "At the heart of the city" },
  { icon: Building2, title: "Modern Infrastructure", text: "Built for the future" },
  { icon: Handshake, title: "Business Opportunities", text: "Grow your business" },
  { icon: Gem, title: "Exceptional Experience", text: "Shop, work and enjoy" },
];

const homeHeading = (
  <>
    Why <span className="text-gold">Police Plaza, Sreenagar, Munshiganj?</span>
  </>
);

export default function WhyPolicePlaza({ heading = homeHeading, reasons = homeReasons }) {
  return (
    <section className="bg-cream py-8">
      <Container>
        <LineHeading>{heading}</LineHeading>

        <ul className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col items-center px-4 text-center lg:border-l lg:border-gold-border lg:first:border-l-0"
            >
              <Icon aria-hidden="true" size={34} strokeWidth={1.5} className="text-gold" />
              <h3 className="mt-3 text-sm font-bold text-navy md:text-base">{title}</h3>
              <p className="mt-1 text-xs text-text-muted md:text-sm">{text}</p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}