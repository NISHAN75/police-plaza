import { Building2, Gem, Handshake, MapPin } from "lucide-react";
import VisionMission from "../components/about/VisionMission.jsx";
import AboutSection from "../components/home/AboutSection.jsx";
import ChairmanMessage from "../components/home/ChairmanMessage.jsx";
import WhyPolicePlaza from "../components/home/WhyPolicePlaza.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import PageHero from "../components/ui/PageHero.jsx";

const aboutReasons = [
  { icon: MapPin, title: "Strategic Location", text: "At the heart of the city" },
  { icon: Building2, title: "Modern Infrastructure", text: "Built for the future" },
  { icon: Handshake, title: "Business Opportunities", text: "Grow your business" },
  { icon: Gem, title: "Quality Environment", text: "Shop, work and thrive" },
];

export default function About() {
  return (
    <main>
      <PageHero
        compact
        eyebrow="About Police Plaza, Sreenagar, Munshiganj"
        title="Building Spaces. Creating Opportunities."
        highlight="Creating Opportunities."
        subtitle="Police Plaza, Sreenagar, Munshiganj is a premier commercial real estate and shopping destination, designed to bring business, lifestyle and community together."
        image="/images/banner/banner-img-01.jpg"
      />
      <AboutSection eyebrow="Who We Are" slanted={false} buttonTo="/gallery" />
      <VisionMission />
      <ChairmanMessage headingClass="uppercase text-gold-dark" />
      <WhyPolicePlaza
        heading={<span className="uppercase text-gold-dark">Why Choose Us</span>}
        reasons={aboutReasons}
      />
      <CTASection
        title="Be Part of Our"
        highlight="Growing Story."
        buttonLabel="Contact Us"
        buttonTo="/contact"
      />
    </main>
  );
}