import AboutSection from "../components/home/AboutSection.jsx";
import FeaturedProjects from "../components/home/FeaturedProjects.jsx";
import HeroBanner from "../components/home/HeroBanner.jsx";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <AboutSection />
      <FeaturedProjects />
    </main>
  );
}