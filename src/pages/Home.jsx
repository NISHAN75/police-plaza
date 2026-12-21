import AboutSection from "../components/home/AboutSection.jsx";
import ChairmanMessage from "../components/home/ChairmanMessage.jsx";
import FeaturedProjects from "../components/home/FeaturedProjects.jsx";
import HeroBanner from "../components/home/HeroBanner.jsx";
import ProjectGallery from "../components/home/ProjectGallery.jsx";
import WhyPolicePlaza from "../components/home/WhyPolicePlaza.jsx";
import CTASection from "../components/ui/CTASection.jsx";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <AboutSection />
      <ProjectGallery />
      <FeaturedProjects />
      <WhyPolicePlaza />
      <ChairmanMessage />
      <CTASection
        title="Discover Opportunities at"
        highlight="Police Plaza."
        buttonLabel="Contact Us"
        buttonTo="/contact"
      />
    </main>
  );
}