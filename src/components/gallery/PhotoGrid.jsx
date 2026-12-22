
import { Play } from "lucide-react";
import { useState } from "react";
import Container from "../ui/Container.jsx";
import Lightbox from "./Lightbox.jsx";

const big = "col-span-2 row-span-2 md:col-span-6";
const small = "md:col-span-3";
const single = "col-span-2 row-span-2 md:col-span-12";

function showFallback(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = "/images/building-1.svg";
}

export default function PhotoGrid({ items: photos }) {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-cream py-10">
      <Container>
        <div aria-hidden="true" className="mb-8 flex justify-between">
          <span className="h-px w-24 bg-gold sm:w-40" />
          <span className="h-px w-24 bg-gold sm:w-40" />
        </div>

        <div className="grid grid-flow-row-dense auto-rows-[130px] grid-cols-2 gap-2 md:auto-rows-[160px] md:grid-cols-12 lg:auto-rows-[190px]">
          {photos.map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${photo.type === "video" ? "Play video" : "Open photo"}: ${photo.title}`}
              className={`group relative overflow-hidden rounded-md ${
                photos.length === 1
                  ? single
                  : photo.type === "video"
                    ? big
                    : small
              }`}
            >
              <img
                src={photo.src}
                onError={showFallback}
                alt={photo.title}
                className={`h-full w-full ${
                  photos.length === 1
                    ? "bg-navy object-contain"
                    : "object-cover"
                } transition duration-500 group-hover:scale-105`}
              />

              {photo.type === "video" && (
                <span className="absolute inset-0 flex items-center justify-center bg-navy-darker/30">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-cream text-navy transition group-hover:scale-110">
                    <Play
                      aria-hidden="true"
                      size={24}
                      fill="currentColor"
                    />
                  </span>
                </span>
              )}
            </button>
          ))}
        </div>
      </Container>

      <Lightbox
        items={photos}
        active={active}
        setActive={setActive}
      />
    </section>
  );
}
