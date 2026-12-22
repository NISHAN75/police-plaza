import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import FloorGallery from "../components/gallery/FloorGallery.jsx";
import PhotoGrid from "../components/gallery/PhotoGrid.jsx";
import floorMedia from "../data/floorGallery.json";
import { floorLinks, homeVideo } from "../data/siteData.js";

export default function FloorGalleryPage() {
  const { floorId } = useParams();
  const floor = floorLinks.find(({ id }) => id === floorId);

  // Onno floor e gele page er upor theke shuru hobe
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [floorId]);

  if (!floor) return <Navigate to="/not-found" replace />;

  // floorGallery.json theke oi floor-er chobi/video
  const media = (floorMedia[floor.id] || [{ type: "image", src: floor.image }]).map((item) => {
    const title = item.title || floor.name;
    if (item.type !== "video") return { ...item, title };

    // Ashol ID na boshale apatoto home page-er video cholbe
    const id = item.id === "GOOGLE_DRIVE_VIDEO_ID" ? homeVideo?.id : item.id;
    return {
      ...item,
      title,
      src: item.src || `https://drive.google.com/thumbnail?id=${id}&sz=w1600`,
      video: `https://drive.google.com/file/d/${id}/preview`,
    };
  });

  // Prothom video boro tile-e, tarpor baki shob chobi/video
  const video = media.find((item) => item.type === "video") || homeVideo;
  const rest = media.filter((item) => item !== video);
  // 4 tar kom hole onno floor-er chobi diye dummy vorti
  const dummy = floorLinks
    .filter((f) => f.id !== floor.id)
    .slice(0, Math.max(0, 4 - rest.length))
    .map((f) => ({ type: "image", src: f.image, title: f.name }));
  const items = [video, ...rest, ...dummy].filter(Boolean);

  return (
    <main className="bg-cream">
      <section className="bg-navy px-4 pb-12 pt-32 text-center">
        <h1 className="font-heading text-4xl font-semibold text-white md:text-5xl">
          {floor.name} Gallery
        </h1>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {floor.id.toUpperCase()}
        </p>
        <Link to="/gallery" className="mt-4 inline-block text-sm text-white underline">
          Back to Gallery
        </Link>
      </section>

      <PhotoGrid key={floor.id} items={items} />
      <FloorGallery exclude={floor.id} heading="Remaining Galleries" />
    </main>
  );
}