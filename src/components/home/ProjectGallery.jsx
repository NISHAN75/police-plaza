import { useLenis } from "lenis/react";
import { Play, Video, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { homeVideo as film, homePhotos as photos } from "../../data/siteData.js";
import Button from "../ui/Button.jsx";
import Container from "../ui/Container.jsx";
import LineHeading from "./LineHeading.jsx";

// Video ba chobi change korte hole shudhu ei data gulo edit koro
function showFallback(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/images/building-1.svg";
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

export default function ProjectGallery() {
  const lenis = useLenis();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") setPlaying(false);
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
  }, [playing, lenis]);

  return (
    <section className="bg-cream py-8">
      <Container>
        <LineHeading>
          Project <span className="text-gold">Gallery</span>
        </LineHeading>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-[2fr_1fr_1fr]">
          {/* Boro video card */}
          {film && (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${film.title}`}
              className={`group relative col-span-2 aspect-[4/3] overflow-hidden rounded-sm text-left lg:col-span-1 lg:row-span-2 lg:aspect-auto ${focusRing}`}
            >
              <img
                src={film.src}
                onError={showFallback}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-darker/95 via-navy-darker/20 to-navy-darker/30" />
              {film.duration && (
                <span className="absolute left-4 top-4 flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Video aria-hidden="true" size={14} />
                  {film.duration}
                </span>
              )}
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-cream text-navy transition group-hover:scale-110">
                <Play aria-hidden="true" size={22} fill="currentColor" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block text-xs font-semibold text-gold-light">Featured Film</span>
                <span className="mt-1 block text-base font-bold text-white md:text-lg">
                  {film.title}
                </span>
              </span>
            </button>
          )}

          {/* 4 ta choto chobi */}
          {photos.map((photo) => (
            <Link
              key={photo.title}
              to={photo.to?.replace("/projects/", "/gallery/") ?? "/gallery"}
              className={`group relative aspect-[4/3] overflow-hidden rounded-sm border border-gold-border ${focusRing}`}
            >
              <img
                src={photo.src}
                onError={showFallback}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-navy/85 px-2 py-1.5 text-[11px] font-semibold text-white sm:px-3 sm:py-2 sm:text-sm">
                {photo.title}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Button to="/gallery" variant="navy" arrow>
            Explore More
          </Button>
        </div>
      </Container>

      {/* Video popup */}
      {playing && film && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={film.title}
          onClick={() => setPlaying(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-darker/95 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="aspect-video w-full max-w-[min(64rem,140vh)]"
          >
            <iframe
              src={film.video}
              title={film.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="h-full w-full rounded-md border-0 bg-black"
            />
          </div>
          <button
            type="button"
            autoFocus
            aria-label="Close video"
            onClick={() => setPlaying(false)}
            className="absolute right-4 top-4 rounded-full border border-gold-border p-2 text-white hover:bg-gold hover:text-navy"
          >
            <X size={22} />
          </button>
        </div>
      )}
    </section>
  );
}