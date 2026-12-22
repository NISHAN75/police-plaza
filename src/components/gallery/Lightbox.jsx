import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";

function showFallback(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/images/building-1.svg";
}

const arrowClass =
  "absolute top-1/2 -translate-y-1/2 rounded-full border border-gold-border bg-navy/80 p-2 text-white transition hover:bg-gold hover:text-navy";

export default function Lightbox({ items: photos, active, setActive }) {
  const lenis = useLenis();
  const isOpen = active !== null;
  const count = photos.length;

  const move = (step) =>
    setActive((i) => (i === null ? i : (i + step + count) % count));

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // popup khola thakle page scroll bondho
    lenis?.stop();
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = oldOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, lenis, count]);

  return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={photos[active].title}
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
                  title={photos[active].title}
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
                alt={photos[active].title}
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
            {photos.length > 1 && (
              <>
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
              </>
            )}

            <p className="absolute bottom-4 text-sm text-white/80">
              {photos[active].title} — {active + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
  );
}
