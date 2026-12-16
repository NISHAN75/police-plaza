import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import LineHeading from "../home/LineHeading.jsx";
import Container from "../ui/Container.jsx";

// Text change korte hole shudhu ei list ta edit koro
const items = [
  {
    icon: Eye,
    title: "Our Vision",
    text: "To be the most trusted and preferred commercial destination, creating lasting value for businesses, customers and the community.",
  },
  {
    icon: Target,
    title: "Our Mission",
    text: "To deliver exceptional commercial spaces, foster business growth and enhance the lifestyle of our community through innovation and quality.",
  },
];

export default function VisionMission() {
  return (
    <section className="bg-cream py-8">
      <Container>
        <LineHeading>
          <span className="uppercase text-gold-dark">Our Vision &amp; Mission</span>
        </LineHeading>

        <div className="grid gap-8 md:grid-cols-2 md:gap-0">
          {items.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-5 md:border-l md:border-gold-border md:px-10 md:first:border-l-0"
            >
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-gold-border text-gold">
                <Icon aria-hidden="true" size={38} strokeWidth={1.4} />
              </span>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-muted">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}