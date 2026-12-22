import { useLenis } from "lenis/react";
import { useEffect } from "react";
import YARL from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import DriveVideo from "../ui/DriveVideo.jsx";

export default function Lightbox({ items, active, setActive }) {
  const lenis = useLenis();
  const open = active !== null;
  const single = items.length <= 1;

  // Popup khola thakle smooth scroll bondho
  useEffect(() => {
    if (!open) return undefined;
    lenis?.stop();
    return () => lenis?.start();
  }, [open, lenis]);

  const slides = items.map((item) =>
    item.type === "video"
      ? { type: "youtube", video: item.video, title: item.title }
      : { src: item.src, alt: item.title },
  );

  return (
    <YARL
      open={open}
      index={active ?? 0}
      close={() => setActive(null)}
      slides={slides}
      // Pichoner page halka dekha jabe, popup er moto
      styles={{ container: { backgroundColor: "rgba(0, 0, 0, 0.8)" } }}
      on={{ view: ({ index }) => open && setActive(index) }}
      carousel={{ finite: single, padding: 0 }}
      controller={{ closeOnBackdropClick: true }}
      render={{
        ...(single && { buttonPrev: () => null, buttonNext: () => null }),
        slide: ({ slide, offset }) => {
          if (slide.type !== "youtube") return undefined; // chobi full size e dekhabe
          return (
            <div
              className="shrink-0 overflow-hidden rounded-xl bg-black shadow-2xl"
              // Reels size (9:16): choto screen eo ratio thik thakbe
              style={{ width: "min(92vw, 48dvh)", aspectRatio: "9 / 16" }}
            >
              {/* shudhu samner video load hobe */}
              {offset === 0 && <DriveVideo src={slide.video} title={slide.title} />}
            </div>
          );
        },
      }}
    />
  );
}