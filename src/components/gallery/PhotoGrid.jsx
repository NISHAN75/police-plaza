import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import Container from "../ui/Container.jsx";

const big = "col-span-2 row-span-2 md:col-span-6";
const small = "md:col-span-3";


const driveVideo = (id, alt, size) => ({
  type: "video",
  alt,
  size,
  src: `https://drive.google.com/thumbnail?id=${id}&sz=w1600`,
  video: `https://drive.google.com/file/d/${id}/preview`, // 
});


const photos = [
  driveVideo("1CPKRW8yu9LP7Uz9_cJPSc0f_T54xssOQ", "Police Plaza Sreenagar video", big),
  { src: "/images/gallery/g1.jpg", alt: "Police Plaza building front", size: small },
  { src: "/images/gallery/g2.jpg", alt: "Shopping atrium", size: small },
  { src: "/images/gallery/g3.jpg", alt: "Event hall", size: small },
  { src: "/images/gallery/g4.jpg", alt: "Reception lobby", size: small },
  { src: "/images/gallery/g5.jpg", alt: "Glass corridor", size: small },
  { src: "/images/gallery/g6.jpg", alt: "Busy shopping floor", size: small },
  { src: "/images/gallery/g7.jpg", alt: "Building at night", size: small },
  { src: "/images/gallery/g8.jpg", alt: "Lounge area", size: small },
];

function showFallback(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/images/building-1.svg";
}

const arrowClass =
  "absolute top-1/2 -translate-y-1/2 rounded-full border border-gold-border bg-navy/80 p-2 text-white transition hover:bg-gold hover:text-navy";

export default function PhotoGrid() {
  const lenis = useLenis();
  const [active, setActive] = useState(null); 
  const isOpen = active !== null;

  const move = (step) =>
    setActive((i) => (i === null ? i : (i + step + photos.length) % photos.length));

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = oldOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, lenis]);

  return (
    <section className="bg-cream py-10">
      <Container>
        <div aria-hidden="true" className="mb-8 flex justify-between">
          <span className="h-px w-24 bg-gold sm:w-40" />
          <span className="h-px w-24 bg-gold sm:w-40" />
        </div>

        <div className="grid auto-rows-[130px] grid-cols-2 gap-2 md:auto-rows-[160px] md:grid-cols-12 lg:auto-rows-[190px]">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${photo.type === "video" ? "Play video" : "Open photo"}: ${photo.alt}`}
              className={`group relative overflow-hidden rounded-md ${photo.size}`}
            >
              <img
                src={photo.src}
                onError={showFallback}
                alt={photo.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              {photo.type === "video" && (
                <span className="absolute inset-0 flex items-center justify-center bg-navy-darker/30">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-cream text-navy transition group-hover:scale-110">
                    <Play aria-hidden="true" size={24} fill="currentColor" />
                  </span>
                </span>
              )}
            </button>
          ))}
        </div>
      </Container>

      {/* Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={photos[active].alt}
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-darker/95 p-4"
          >
            {photos[active].type === "video" ? (
              <div
                key={photos[active].video}
                onClick={(event) => event.stopPropagation()}
                className="mx-10 aspect-video w-full max-w-[min(64rem,140vh)] sm:mx-14"
              >
                <iframe
                  src={photos[active].video}
                  title={photos[active].alt}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full rounded-md border-0 bg-black"
                />
              </div>
            ) : (
              <motion.img
                key={photos[active].src}
                src={photos[active].src}
                onError={showFallback}
                alt={photos[active].alt}
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-h-[80vh] w-full max-w-5xl rounded-md object-contain"
              />
            )}

            <button
              type="button"
              autoFocus
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 rounded-full border border-gold-border p-2 text-white hover:bg-gold hover:text-navy"
            >
              <X size={22} />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              className={`left-3 ${arrowClass}`}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              className={`right-3 ${arrowClass}`}
            >
              <ChevronRight size={24} />
            </button>

            <p className="absolute bottom-4 text-sm text-white/80">
              {active + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}