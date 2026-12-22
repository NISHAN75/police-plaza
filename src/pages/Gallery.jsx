import FloorGallery from "../components/gallery/FloorGallery.jsx";
import PhotoGrid from "../components/gallery/PhotoGrid.jsx";
import CTASection from "../components/ui/CTASection.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import { galleryItems } from "../data/siteData.js";

export default function Gallery() {
  return (
    <main>
      <PageHero
        compact
        eyebrow="Photo Gallery"
        title="A Closer Look at Police Plaza, Sreenagar, Munshiganj."
        highlight="Police Plaza, Sreenagar, Munshiganj."
        subtitle="Explore our spaces, architecture and experiences."
        image="/images/banner/banner-img-01.jpg"
      />
      <PhotoGrid items={galleryItems} />
      <FloorGallery />
      <CTASection
        title="Experience the Elegance of"
        highlight="Police Plaza, Sreenagar, Munshiganj."
        buttonLabel="Contact Us"
        buttonTo="/contact"
      />
    </main>
  );
}