import FloorGallery from "../components/gallery/FloorGallery.jsx";
import PhotoGrid from "../components/gallery/PhotoGrid.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import PageHero from "../components/ui/PageHero.jsx";

export default function Gallery() {
  return (
    <main>
      <PageHero
        compact
        eyebrow="Photo Gallery"
        title="A Closer Look at Police Plaza."
        highlight="Police Plaza."
        subtitle="Explore our spaces, architecture and experiences."
        image="/images/banner/banner-img-01.jpg"
      />
      <PhotoGrid />
      <FloorGallery />
      <CTASection
        title="Experience the Elegance of"
        highlight="Police Plaza."
        buttonLabel="Contact Us"
        buttonTo="/contact"
      />
    </main>
  );
}