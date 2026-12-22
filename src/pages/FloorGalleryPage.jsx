import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import FloorGallery from "../components/gallery/FloorGallery.jsx";
import PhotoGrid from "../components/gallery/PhotoGrid.jsx";
import floorMedia from "../data/floorGallery.json";
import { useSheetVideos } from "../data/sheetVideos.js";
import { floorLinks, homeVideo } from "../data/siteData.js";
import { videoLinks } from "../data/video.js";

export default function FloorGalleryPage() {
  const { floorId } = useParams();
  const sheet = useSheetVideos();
  const floor = floorLinks.find(({ id }) => id === floorId);

  // Onno floor e gele page er upor theke shuru hobe
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [floorId]);

  if (!floor) return <Navigate to="/not-found" replace />;

  const media = floorMedia[floor.id] || [{ type: "image", src: floor.image }];
  const photos = media
    .filter((item) => item.type === "image")
    .map((item) => ({ ...item, title: item.title || floor.name }));

  // floorGallery.json-er video (YouTube ba Drive link)
  const jsonVideos = media
    .filter((item) => item.type === "video" && (item.link || item.id))
    .map((item) => ({ type: "video", title: item.title || floor.name, ...videoLinks(item.link || item.id) }));

  // Age Sheet-er video, na thakle JSON, seta-o na thakle home video
  const home = sheet.home?.[0] ?? homeVideo;
  const videos = sheet[floor.id] ?? (jsonVideos.length ? jsonVideos : home ? [home] : []);
  const items = [...videos.slice(0, 1), ...photos, ...videos.slice(1)];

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